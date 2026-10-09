FROM php:8.2-apache
RUN a2enmod headers rewrite setenvif && \
    printf 'upload_max_filesize=512M\npost_max_size=520M\nmax_execution_time=180\nmax_input_time=180\n' \
    > /usr/local/etc/php/conf.d/jiuliu-upload.ini
COPY apache-site.conf /etc/apache2/conf-available/jiuliu-security.conf
RUN a2enconf jiuliu-security
COPY entrypoint.sh /usr/local/bin/jiuliu-entrypoint
RUN chmod 755 /usr/local/bin/jiuliu-entrypoint
ENTRYPOINT ["/usr/local/bin/jiuliu-entrypoint"]
CMD ["apache2-foreground"]
