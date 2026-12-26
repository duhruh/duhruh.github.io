/* ==========================================================================
   duhruh.me — Blog Posts Manifest
   Add new entries at the top of window.BLOG_POSTS to publish to #blog.
   ========================================================================== */

window.BLOG_POSTS = [
  {
    slug: 'trusting-your-docker-apps',
    title: 'Trusting Your Docker Apps: Setting up your own Certificate Authority',
    date: 'October 8, 2020',
    readTime: '6 min read',
    tags: ['docker', 'homelab', 'tls', 'coredns', 'smallstep'],
    summary: 'Standing up CoreDNS, Nginx Proxy Manager, and Smallstep step-ca so every internal Docker web app gets a real green lock in the browser.',
    sourceUrl: 'https://medium.com/@duhruh/trusting-your-docker-apps-setting-up-your-own-certificate-authority-7d1dbfb7dc4',
    content: `
<p>If you&rsquo;re anything like me you like building an overly complicated infrastructure just because you can. I&rsquo;ve recently been diving into the <a href="https://www.reddit.com/r/homelab/" target="_blank" rel="noopener noreferrer">r/homelab</a> lifestyle, setting up a <a href="https://en.wikipedia.org/wiki/Network-attached_storage" target="_blank" rel="noopener noreferrer">NAS</a> putting <a href="https://www.docker.com/" target="_blank" rel="noopener noreferrer">Docker</a> on it, <a href="https://www.portainer.io/" target="_blank" rel="noopener noreferrer">Portainer</a> for managing containers and a slew of other apps to help run <a href="https://www.plex.tv/" target="_blank" rel="noopener noreferrer">Plex</a>. At some point I realized that so many of my applications had self signed certificates and others nothing at all. This is just unacceptable.</p>

<p>So I decided to stand up my own <a href="https://en.wikipedia.org/wiki/Certificate_authority" target="_blank" rel="noopener noreferrer">Certificate Authority</a> to centralize the distribution and creation of <a href="https://en.wikipedia.org/wiki/Transport_Layer_Security" target="_blank" rel="noopener noreferrer">SSL/TLS</a> certificates. Let&rsquo;s get to it!</p>

<blockquote>Note: This post is mainly about setting up a valid Certificate Authority though I will have to go into some of the details of my setup in particular, you can just pick and choose the parts that are relevant to you.</blockquote>

<h3>Prerequisites</h3>
<ul>
  <li>Docker</li>
  <li><a href="https://nginxproxymanager.com/" target="_blank" rel="noopener noreferrer">Nginx Proxy Manager</a></li>
  <li><a href="https://smallstep.com/certificates/" target="_blank" rel="noopener noreferrer">Smallstep/certificates</a></li>
  <li><a href="https://coredns.io/" target="_blank" rel="noopener noreferrer">CoreDNS</a></li>
</ul>

<h3>Overall Idea</h3>
<p>We get all custom domains to resolve to the same IP address which is the IP address of the server our Docker cluster is running on. Then we have our reverse proxy listening on port 80 and 443 which will serve up our SSL/TLS certificates provided by Smallstep/certificates and then forward the request to the backend container in our cluster.</p>

<figure>
  <img alt="Architecture diagram showing DNS resolution, Nginx Proxy Manager, Smallstep CA, and Docker apps" src="https://cdn-images-1.medium.com/max/801/1*bThvPMN6yXYGi6Dck23Ugw.png" loading="lazy">
</figure>

<h3>CoreDNS</h3>
<p>Since I couldn&rsquo;t get mDNS working within my Docker cluster I just decided to set up my own DNS server. CoreDNS is simple enough that it allows you to just give it a host file and serve that for DNS queries. No managing of zone files!</p>

<p>First we&rsquo;ll need to create a Corefile, this file is used to setup the various server blocks we want to respond to DNS queries with. You&rsquo;ll want to add one for every custom domain you want to resolve. You&rsquo;ll notice at the bottom there is a catch all which is used to serve all domains not explicitly specified.</p>

<pre><code>// Corefile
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
}</code></pre>

<blockquote>You can actually specify any domain you want here, for instance if you want to hijack google.com &#128540;</blockquote>

<p>The follow file is the resolver.conf file for CoreDNS to do forward lookups to if it cannot resolve a given domain. You can make these any DNS servers of your choosing.</p>
<ul>
  <li><a href="https://developers.google.com/speed/public-dns/docs/using#addresses" target="_blank" rel="noopener noreferrer">Google</a></li>
  <li><a href="https://blog.cloudflare.com/announcing-1111/" target="_blank" rel="noopener noreferrer">Cloudflare</a></li>
  <li><a href="https://www.privateinternetaccess.com/pages/client-support/#tenth" target="_blank" rel="noopener noreferrer">Private Internet Access</a></li>
  <li>&hellip;</li>
</ul>

<p>I&rsquo;ll use Googles here.</p>

<pre><code>// resolve.conf
nameserver 8.8.8.8
nameserver 8.8.4.4</code></pre>

<p>Below is the section you can go wild and add any custom domain names you want to be able to resolve into your cluster. The one to give the most attention to here is <code>ca.local</code> for the internal certificate authority we&rsquo;re setting up. This needs to be the exact domain that you will later use to initialize Smallstep/certificates.</p>

<pre><code>// hosts
192.168.x.x  foo.local   //Replace with IP address of server
192.168.x.x  ca.local    //Replace with IP address of server
192.168.x.x  proxy.local //Replace with IP address of server</code></pre>

<p>Finally you can launch the DNS server, make sure you&rsquo;ve put all of the files above into the directory you&rsquo;re bind mounting into the container.</p>

<pre><code>$ docker run \\
  --name coredns \\
  --restart=always \\
  -d \\
  -v /app/coredns/config:/config \\
  -p 53:53/tcp \\
  -p 53:53/udp \\
  -p 9153:9153 \\
  coredns/coredns -conf /config/Corefile</code></pre>

<p>After this is done, you&rsquo;ll need to update your router&rsquo;s DNS server to include this DNS server. This step is completely dependent on what router you have. The only suggestion I can give you here is to make this DNS server the primary and make any public DNS server the secondary. Consult the list above for tips. The reason for this is so that if CoreDNS ever goes down, you&rsquo;ll still be able to resolve domain names on the rest of your devices.</p>

<p>To make sure everything worked after you&rsquo;ve updated your router you can run one of the following.</p>

<pre><code>// Linux
$ dig ca.local

// Windows PowerShell
$ nslookup ca.local</code></pre>

<p>If they resolve to the correct IP congratulations, you now have your own DNS server and can resolve custom domains. If not try flushing your DNS cache.</p>

<h3>Nginx Proxy Manager</h3>
<p>This part is pretty straight forward. I deployed <a href="https://hub.docker.com/r/jlesage/nginx-proxy-manager" target="_blank" rel="noopener noreferrer">jlesage/nginx-proxy-manager</a></p>

<pre><code>$ docker run \\
  --name nginx-proxy-manager \\
  --restart=always \\
  -d \\
  -p 443:443 \\
  -p 80:8080 \\
  -p 8181:8181 \\
  -p 4443:4444 \\
  -v /app/nginx-proxy-manager/config:/config \\
  jlesage/nginx-proxy-manager</code></pre>

<p>After that the web interface is available on <code>http://$SERVER_IP:8181</code> now just create a proxy host that looks something like the following.</p>

<figure>
  <img alt="Nginx Proxy Manager proxy host configuration" src="https://cdn-images-1.medium.com/max/943/1*TBBOikVPg5VSPw07L_t4QA.png" loading="lazy">
</figure>

<p>Do that for all the domains you declared in your CoreDNS Corefile. Make sure to set the IP address here to the Docker cluster and the port to the exposed port of the application you want to proxy to.</p>

<p>Once you&rsquo;ve added those you can try hitting <code>http://proxy.local</code> in your browser and you should see the web interface for the Nginx Proxy Manager!</p>

<p>One last thing you need to do here is create a stream, this is really only for the initial setup and can be deleted once the tutorial is over.</p>

<figure>
  <img alt="Nginx Proxy Manager stream configuration for ca.local:4443" src="https://cdn-images-1.medium.com/max/948/1*1RjJiOlpLP_BBD14lyMKYg.png" loading="lazy">
</figure>

<p>The reason we need this is because initially the certificate authority wants to serve it&rsquo;s own TLS/SSL certificate so we need to skip the proxy manager for the first requests to <code>https://ca.local:4443</code></p>

<p>You&rsquo;ll need this section for later once the certificates are generated, simple open up the Add Custom Certificate form in the Nginx Proxy Manager UI on the SSL Certificates page.</p>

<figure>
  <img alt="Add Custom Certificate dialog in Nginx Proxy Manager" src="https://cdn-images-1.medium.com/max/509/1*rpaId6F7t-ktTN7wIQip9g.png" loading="lazy">
</figure>

<h3>Smallstep/Certificates</h3>
<p>This is where I&rsquo;m probably doing things the wrong way or rather, not the most proper way but it works for me and I&rsquo;m not opposed to updating it. I know I should be setting up multiple provisioners and not using the same one to generate all the certs, I know. I just wanted to get things off the ground.</p>

<p>The first part of this is mostly just following the smallstep/certificates <a href="https://github.com/smallstep/certificates/blob/master/docs/docker.md" target="_blank" rel="noopener noreferrer">getting started guide for Docker</a>. I&rsquo;ve copied the relevant parts below. This is the section we&rsquo;ll need to use the exact domain name we setup in our CoreDNS configuration.</p>

<pre><code>$ docker pull smallstep/step-ca
$ docker volume create certificates
$ docker run -it --rm -v certificates:/home/step smallstep/step-ca sh

$ step ca init
&#10004; What would you like to name your new PKI? (e.g. Smallstep): Smallstep
&#10004; What DNS names or IP addresses would you like to add to your new CA? (e.g. ca.smallstep.com[,1.1.1.1,etc.]): ca.local
&#10004; What address will your new CA listen at? (e.g. :443): :9000
&#10004; What would you like to name the first provisioner for your new CA? (e.g. you@smallstep.com): admin
&#10004; What do you want your password to be? [leave empty and we'll generate one]: &lt;your password here&gt;

Generating root certificate...
all done!

Generating intermediate certificate...
all done!

&#10004; Root certificate: /home/step/certs/root_ca.crt
&#10004; Root private key: /home/step/secrets/root_ca_key
&#10004; Root fingerprint: f9e45ae9ec5d42d702ce3...
&#10004; Intermediate certificate: /home/step/certs/intermediate_ca.crt
&#10004; Intermediate private key: /home/step/secrets/intermediate_ca_key
&#10004; Default configuration: /home/step/config/defaults.json
&#10004; Certificate Authority configuration: /home/step/config/ca.json

Your PKI is ready to go. To generate certificates for individual services see 'step help ca'.</code></pre>

<p>After the CA initialized you&rsquo;ll want to do a couple more things before exiting out of the container. First there was a password either you inputted or was generated for you. You&rsquo;ll need it for the next section.</p>

<pre><code>$ echo &lt;your password here&gt; &gt; /home/step/secrets/password
$ vi /home/step/config/ca.json
add the following lines

&ldquo;encryptedKey&rdquo;: &ldquo;....&rdquo;,
+ &quot;claims&quot;: {
+   &quot;minTLSCertDuration&quot;: &quot;5s&quot;,
+   &quot;maxTLSCertDuration&quot;: &quot;8760h&quot; // pick any duration that you need
+   &quot;defaultTLSCertDuration&quot;: &quot;2h&quot;,
+   &quot;disableRenewal&quot;: true
+ }</code></pre>

<p>The <code>ca.json</code> file you just edited allows you to create SSL/TLS certificates that expire in a year. If you don&rsquo;t change this the default is 12 hours. See <a href="https://github.com/smallstep/certificates/blob/master/docs/GETTING_STARTED.md#use-custom-claims-for-provisioners-to-control-certificate-validity-etc" target="_blank" rel="noopener noreferrer">here</a> for more information.</p>

<p>Now just spin up the CA</p>

<pre><code>$ docker run \\
  --name certificate-authority \\
  --restart=always \\
  -d \\
  -p 127.0.0.1:9000:9000 \\
  -v certificates:/home/step \\
  smallstep/step-ca</code></pre>

<p>Now there exists a <a href="https://hub.docker.com/r/smallstep/step-cli" target="_blank" rel="noopener noreferrer">smallstep/step-cli</a> Docker image, however since I needed to inspect some things and I have opinions on how containers should be using ENTRYPOINT&rsquo;s I made my own below.</p>

<pre><code>// Dockerfile
// $ docker build -t duhruh/step-cli .

FROM debian
RUN apt-get update &amp;&amp; apt-get install wget curl -y
RUN wget https://github.com/smallstep/cli/releases/download/v0.14.6/step-cli_0.14.6_amd64.deb
RUN dpkg -i step-cli_0.14.6_amd64.deb
WORKDIR /home/step
ENTRYPOINT [&quot;step&quot;]</code></pre>

<p>You can attempt to use the official one, but from here out it is assumed we&rsquo;re using the one above.</p>

<p>You can run the following script to auto generate the certificates you need. However I encourage you to look at it and understand what it does. <a href="https://gist.github.com/duhruh/be60b129fd5db85a457d8e977754f447" target="_blank" rel="noopener noreferrer">Current Script Here</a>.</p>

<pre><code>#!/usr/bin/env bash

DOMAINS=&quot;ca.local proxy.local&quot; // add domains here as you please
NOT_AFTER=8760h
CA_URL=https://ca.local:4443
MOUNT=$(pwd)
PUID=1000
PGID=1000
IMAGE=duhruh/step-cli
ROOT_CERT=root_ca.crt

echo &quot;generating things&quot;

generate_certs() {
  docker run -it --rm \\
     --network host \\
     -e &quot;STEPDEBUG=1&quot; \\
     -v \${MOUNT}:/home/step \\
     -v certificates:/root-certs \\
     --user \${PUID}:\${PGID} \\
     \${IMAGE} ca certificate \${1} \${1}.crt \${1}.key \\
     --ca-url=\${CA_URL} \\
     --root=/root-certs/certs/root_ca.crt \\
     -kty=RSA \\
     -not-after=\${NOT_AFTER} \\
     -provisioner-password-file=/root-certs/secrets/password

  mkdir -p certs/\${1}
  mv \${1}.* certs/\${1}/
  cp \${ROOT_CERT} certs/\${1}/
}

fingerprint() {
  docker run -it --rm \\
    -v \${MOUNT}:/home/step \\
    -v certificates:/root-certs \\
    --user \${PUID}:\${PGID} \\
    \${IMAGE} certificate fingerprint /root-certs/certs/root_ca.crt
}

download_root_cert() {
  docker run -it --rm \\
    --network host \\
    -v \${MOUNT}:/home/step \\
    --user \${PUID}:\${PGID} \\
    \${IMAGE} ca root \${ROOT_CERT} \\
    --ca-url=\${CA_URL} \\
    --fingerprint=\${1}
}

FINGERPRINT=$(fingerprint | tr -d '\\n' | tr -d '\\r')

download_root_cert \${FINGERPRINT}

for val in $DOMAINS; do
  echo &quot;generating certs for \${val}&quot;
  generate_certs $val
done

rm \${ROOT_CERT}</code></pre>

<p>In the directory you ran this script you&rsquo;ll see a new folder called <code>certs/</code>. This folder contains all the certificates you&rsquo;ll need to add back to the Nginx Proxy Manager.</p>

<h3>Trusting The Root Certificate</h3>
<p>Now Smallstep/certificates cli does offer a way to install the root ca certificate. However I didn&rsquo;t bother learning how to do it on Windows. In the above step you can look in any of the generated certificate folders and you should see a <code>root_ca.crt</code>. They&rsquo;re all the same, take one of them and add it as a trusted root certificate in any computer you&rsquo;ll be accessing these web apps from. You only need to do this once.</p>

<h3>Conclusion</h3>
<p>So after all of that, what did we accomplish. Well now you get to see a little lock in the top left corner of your address bar when going to internal web apps. &#127881;</p>
`
  }
];
