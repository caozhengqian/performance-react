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