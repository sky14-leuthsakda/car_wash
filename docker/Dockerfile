FROM php:8.2-apache

# ຕິດຕັ້ງ PDO MySQL ແລະ mysqli extensions
RUN docker-php-ext-install pdo pdo_mysql mysqli

# ເປີດໃຊ້ງານ Apache mod_rewrite ແລະ ອະນຸຍາດ .htaccess (ສຳລັບ Custom Error Pages & Security)
RUN a2enmod rewrite \
    && sed -i '/<Directory \/var\/www\/>/,/<\/Directory>/ s/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf

# ຕັ້ງຄ່າ Timezone ໃຫ້ເປັນເວລາລາວ (Asia/Vientiane)
RUN echo "date.timezone = Asia/Vientiane" > /usr/local/etc/php/conf.d/timezone.ini
