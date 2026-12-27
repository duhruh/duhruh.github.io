If you’re anything like me you like building an overly complicated infrastructure just because you can. I’ve recently been diving into the [r/homelab](https://www.reddit.com/r/homelab/) lifestyle, setting up a [NAS](https://en.wikipedia.org/wiki/Network-attached_storage) putting [Docker](https://www.docker.com/) on it, [Portainer](https://www.portainer.io/) for managing containers and a slew of other apps to help run [Plex](https://www.plex.tv/). At some point I realized that so many of my applications had self signed certificates and others nothing at all. This is just unacceptable.

So I decided to stand up my own [Certificate Authority](https://en.wikipedia.org/wiki/Certificate_authority) to centralize the distribution and creation of [SSL/TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security) certificates. Let’s get to it!

> Note: This post is mainly about setting up a valid Certificate Authority though I will have to go into some of the details of my setup in particular, you can just pick and choose the parts that are relevant to you.

### Prerequisites

- Docker
- [Nginx Proxy Manager](https://nginxproxymanager.com/)
- [Smallstep/certificates](https://smallstep.com/certificates/)
- [CoreDNS](https://coredns.io/)

### Overall Idea

We get all custom domains to resolve to the same IP address which is the IP address of the server our Docker cluster is running on. Then we have our reverse proxy listening on port 80 and 443 which will serve up our SSL/TLS certificates provided by Smallstep/certificates and then forward the request to the backend container in our cluster.

![Architecture diagram showing DNS resolution, Nginx Proxy Manager, Smallstep CA, and Docker apps](https://cdn-images-1.medium.com/max/801/1*bThvPMN6yXYGi6Dck23Ugw.png)

### CoreDNS

Since I couldn’t get mDNS working within my Docker cluster I just decided to set up my own DNS server. CoreDNS is simple enough that it allows you to just give it a host file and serve that for DNS queries. No managing of zone files!

First we’ll need to create a Corefile, this file is used to setup the various server blocks we want to respond to DNS queries with. You’ll want to add one for every custom domain you want to resolve. You’ll notice at the bottom there is a catch all which is used to serve all domains not explicitly specified.

```
// Corefile
proxy.local:53 {
  hosts /config/hosts
  log stdout
  errors stdout
}

foo.local:53 {
  hosts /config/hosts
  log stdout
  errors stdout
}

ca.local:53 {
  hosts /config/hosts
  log stdout
  errors stdout
}

.:53 {
  forward . /config/resolv.conf
}
```

> You can actually specify any domain you want here, for instance if you want to hijack google.com 😜

The follow file is the resolver.conf file for CoreDNS to do forward lookups to if it cannot resolve a given domain. You can make these any DNS servers of your choosing.

- [Google](https://developers.google.com/speed/public-dns/docs/using#addresses)
- [Cloudflare](https://blog.cloudflare.com/announcing-1111/)
- [Private Internet Access](https://www.privateinternetaccess.com/pages/client-support/#tenth)
- …

I’ll use Googles here.

```
// resolve.conf
nameserver 8.8.8.8
nameserver 8.8.4.4
```

Below is the section you can go wild and add any custom domain names you want to be able to resolve into your cluster. The one to give the most attention to here is `ca.local` for the internal certificate authority we’re setting up. This needs to be the exact domain that you will later use to initialize Smallstep/certificates.

```
// hosts
192.168.x.x  foo.local   //Replace with IP address of server
192.168.x.x  ca.local    //Replace with IP address of server
192.168.x.x  proxy.local //Replace with IP address of server
```

Finally you can launch the DNS server, make sure you’ve put all of the files above into the directory you’re bind mounting into the container.

```
$ docker run \
  --name coredns \
  --restart=always \
  -d \
  -v /app/coredns/config:/config \
  -p 53:53/tcp \
  -p 53:53/udp \
  -p 9153:9153 \
  coredns/coredns -conf /config/Corefile
```

After this is done, you’ll need to update your router’s DNS server to include this DNS server. This step is completely dependent on what router you have. The only suggestion I can give you here is to make this DNS server the primary and make any public DNS server the secondary. Consult the list above for tips. The reason for this is so that if CoreDNS ever goes down, you’ll still be able to resolve domain names on the rest of your devices.

To make sure everything worked after you’ve updated your router you can run one of the following.

```
// Linux
$ dig ca.local

// Windows PowerShell
$ nslookup ca.local
```

If they resolve to the correct IP congratulations, you now have your own DNS server and can resolve custom domains. If not try flushing your DNS cache.

### Nginx Proxy Manager

This part is pretty straight forward. I deployed [jlesage/nginx-proxy-manager](https://hub.docker.com/r/jlesage/nginx-proxy-manager)

```
$ docker run \
  --name nginx-proxy-manager \
  --restart=always \
  -d \
  -p 443:443 \
  -p 80:8080 \
  -p 8181:8181 \
  -p 4443:4444 \
  -v /app/nginx-proxy-manager/config:/config \
  jlesage/nginx-proxy-manager
```

After that the web interface is available on `http://$SERVER_IP:8181` now just create a proxy host that looks something like the following.

![Nginx Proxy Manager proxy host configuration](https://cdn-images-1.medium.com/max/943/1*TBBOikVPg5VSPw07L_t4QA.png)

Do that for all the domains you declared in your CoreDNS Corefile. Make sure to set the IP address here to the Docker cluster and the port to the exposed port of the application you want to proxy to.

Once you’ve added those you can try hitting `http://proxy.local` in your browser and you should see the web interface for the Nginx Proxy Manager!

One last thing you need to do here is create a stream, this is really only for the initial setup and can be deleted once the tutorial is over.

![Nginx Proxy Manager stream configuration for ca.local:4443](https://cdn-images-1.medium.com/max/948/1*1RjJiOlpLP_BBD14lyMKYg.png)

The reason we need this is because initially the certificate authority wants to serve it’s own TLS/SSL certificate so we need to skip the proxy manager for the first requests to `https://ca.local:4443`

You’ll need this section for later once the certificates are generated, simple open up the Add Custom Certificate form in the Nginx Proxy Manager UI on the SSL Certificates page.

![Add Custom Certificate dialog in Nginx Proxy Manager](https://cdn-images-1.medium.com/max/509/1*rpaId6F7t-ktTN7wIQip9g.png)

### Smallstep/Certificates

This is where I’m probably doing things the wrong way or rather, not the most proper way but it works for me and I’m not opposed to updating it. I know I should be setting up multiple provisioners and not using the same one to generate all the certs, I know. I just wanted to get things off the ground.

The first part of this is mostly just following the smallstep/certificates [getting started guide for Docker](https://github.com/smallstep/certificates/blob/master/docs/docker.md). I’ve copied the relevant parts below. This is the section we’ll need to use the exact domain name we setup in our CoreDNS configuration.

```
$ docker pull smallstep/step-ca
$ docker volume create certificates
$ docker run -it --rm -v certificates:/home/step smallstep/step-ca sh

$ step ca init
✔ What would you like to name your new PKI? (e.g. Smallstep): Smallstep
✔ What DNS names or IP addresses would you like to add to your new CA? (e.g. ca.smallstep.com[,1.1.1.1,etc.]): ca.local
✔ What address will your new CA listen at? (e.g. :443): :9000
✔ What would you like to name the first provisioner for your new CA? (e.g. you@smallstep.com): admin
✔ What do you want your password to be? [leave empty and we'll generate one]: <your password here>

Generating root certificate...
all done!

Generating intermediate certificate...
all done!

✔ Root certificate: /home/step/certs/root_ca.crt
✔ Root private key: /home/step/secrets/root_ca_key
✔ Root fingerprint: f9e45ae9ec5d42d702ce3...
✔ Intermediate certificate: /home/step/certs/intermediate_ca.crt
✔ Intermediate private key: /home/step/secrets/intermediate_ca_key
✔ Default configuration: /home/step/config/defaults.json
✔ Certificate Authority configuration: /home/step/config/ca.json

Your PKI is ready to go. To generate certificates for individual services see 'step help ca'.
```

After the CA initialized you’ll want to do a couple more things before exiting out of the container. First there was a password either you inputted or was generated for you. You’ll need it for the next section.

```
$ echo <your password here> > /home/step/secrets/password
$ vi /home/step/config/ca.json
add the following lines

“encryptedKey”: “....”,
+ "claims": {
+   "minTLSCertDuration": "5s",
+   "maxTLSCertDuration": "8760h" // pick any duration that you need
+   "defaultTLSCertDuration": "2h",
+   "disableRenewal": true
+ }
```

The `ca.json` file you just edited allows you to create SSL/TLS certificates that expire in a year. If you don’t change this the default is 12 hours. See [here](https://github.com/smallstep/certificates/blob/master/docs/GETTING_STARTED.md#use-custom-claims-for-provisioners-to-control-certificate-validity-etc) for more information.

Now just spin up the CA

```
$ docker run \
  --name certificate-authority \
  --restart=always \
  -d \
  -p 127.0.0.1:9000:9000 \
  -v certificates:/home/step \
  smallstep/step-ca
```

Now there exists a [smallstep/step-cli](https://hub.docker.com/r/smallstep/step-cli) Docker image, however since I needed to inspect some things and I have opinions on how containers should be using ENTRYPOINT’s I made my own below.

```
// Dockerfile
// $ docker build -t duhruh/step-cli .

FROM debian
RUN apt-get update && apt-get install wget curl -y
RUN wget https://github.com/smallstep/cli/releases/download/v0.14.6/step-cli_0.14.6_amd64.deb
RUN dpkg -i step-cli_0.14.6_amd64.deb
WORKDIR /home/step
ENTRYPOINT ["step"]
```

You can attempt to use the official one, but from here out it is assumed we’re using the one above.

You can run the following script to auto generate the certificates you need. However I encourage you to look at it and understand what it does. [Current Script Here](https://gist.github.com/duhruh/be60b129fd5db85a457d8e977754f447).

```
#!/usr/bin/env bash

DOMAINS="ca.local proxy.local" // add domains here as you please
NOT_AFTER=8760h
CA_URL=https://ca.local:4443
MOUNT=$(pwd)
PUID=1000
PGID=1000
IMAGE=duhruh/step-cli
ROOT_CERT=root_ca.crt

echo "generating things"

generate_certs() {
  docker run -it --rm \
     --network host \
     -e "STEPDEBUG=1" \
     -v ${MOUNT}:/home/step \
     -v certificates:/root-certs \
     --user ${PUID}:${PGID} \
     ${IMAGE} ca certificate ${1} ${1}.crt ${1}.key \
     --ca-url=${CA_URL} \
     --root=/root-certs/certs/root_ca.crt \
     -kty=RSA \
     -not-after=${NOT_AFTER} \
     -provisioner-password-file=/root-certs/secrets/password

  mkdir -p certs/${1}
  mv ${1}.* certs/${1}/
  cp ${ROOT_CERT} certs/${1}/
}

fingerprint() {
  docker run -it --rm \
    -v ${MOUNT}:/home/step \
    -v certificates:/root-certs \
    --user ${PUID}:${PGID} \
    ${IMAGE} certificate fingerprint /root-certs/certs/root_ca.crt
}

download_root_cert() {
  docker run -it --rm \
    --network host \
    -v ${MOUNT}:/home/step \
    --user ${PUID}:${PGID} \
    ${IMAGE} ca root ${ROOT_CERT} \
    --ca-url=${CA_URL} \
    --fingerprint=${1}
}

FINGERPRINT=$(fingerprint | tr -d '\n' | tr -d '\r')

download_root_cert ${FINGERPRINT}

for val in $DOMAINS; do
  echo "generating certs for ${val}"
  generate_certs $val
done

rm ${ROOT_CERT}
```

In the directory you ran this script you’ll see a new folder called `certs/`. This folder contains all the certificates you’ll need to add back to the Nginx Proxy Manager.

### Trusting The Root Certificate

Now Smallstep/certificates cli does offer a way to install the root ca certificate. However I didn’t bother learning how to do it on Windows. In the above step you can look in any of the generated certificate folders and you should see a `root_ca.crt`. They’re all the same, take one of them and add it as a trusted root certificate in any computer you’ll be accessing these web apps from. You only need to do this once.

### Conclusion

So after all of that, what did we accomplish. Well now you get to see a little lock in the top left corner of your address bar when going to internal web apps. 🎉
