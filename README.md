## 安装nginx开启全局代理
1. `sudo apt update`更新源
2. `sudo apt install nginx -y`安装
3. `sudo systemctl enable nginx`设置开机启动
## 安装mkcert生成证书
1. `sudo apt install libnss3-tools -y` 安装
2. `curl -JLO "https://dl.filippo.io/mkcert/latest?for=linux/amd64"`下载最新版（适用于常见的 x86_64 架构
3. `chmod +x mkcert-v*-linux-amd64` 赋予执行权限
4. `sudo mv mkcert-v*-linux-amd64 /usr/local/bin/mkcert`移动到系统 PATH 目录
5. `mkcert -install` 安装mkcert
6. `mkcert localhost 127.0.0.1 ::1`生成证书和私钥
7. 配置mkcert根证书拷贝到windows，授信
8. 配置nginx,http下增加
   ```txt
    ##
	# HTTPS + HTTP/2
	##

	server {
		listen 443 ssl http2;
		listen [::]:443 ssl http2;
		server_name localhost;

		# 证书与私钥（与 nginx.conf 同目录，路径按实际部署位置调整）
		ssl_certificate     /etc/nginx/ssl/localhost+2.pem;
		ssl_certificate_key /etc/nginx/ssl/localhost+2-key.pem;

		# 站点根目录（按实际打包产物路径调整）
		root /var/www/html;
		index index.html;
	}

	# 可选：80 端口强制跳转到 HTTPS
	 server {
	 	listen 80;
	 	listen [::]:80;
	 	server_name localhost;
	 	return 301 https://$host$request_uri;
	 }
   ```
9. 拷贝打包文件，存入`/var/html/www`
10.  `sudo nginx -t && sudo nginx -s reload`重启生效