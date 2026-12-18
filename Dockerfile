FROM swr.cn-north-4.myhuaweicloud.com/jmlfood-ams/nginx
COPY dist /usr/share/nginx/html/dist
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
RUN ln -sf /usr/share/zoneinfo/Asia/Shanghai /etc/localtime
RUN echo 'Asia/Shanghai' >/etc/timezone
EXPOSE 80
ENTRYPOINT nginx -g "daemon off;"
