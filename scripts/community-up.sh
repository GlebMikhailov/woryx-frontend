#!/bin/sh
set -eu

node scripts/community-env.mjs
docker compose up -d --wait

# Skip the email-based setup wizard on the local, mail-free instance.
admins=$(docker compose exec -T db psql -U discourse -Atc \
  'SELECT count(*) FROM users WHERE admin AND id > 0')
if [ "$admins" = "0" ]; then
  printf 'admin@woryx.test\ny\n' | docker compose exec -T -u discourse \
    -w /var/www/discourse -e RANDOM_PASSWORD=1 forum bundle exec rake admin:create
fi

sh discourse/apply.sh

curl -fsS --retry 5 --retry-connrefused -o /dev/null http://localhost:4200/
echo 'Woryx Community: http://localhost:4200'
