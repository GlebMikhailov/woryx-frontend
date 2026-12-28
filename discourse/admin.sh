#!/bin/sh
set -eu
email=${1:?Usage: npm run community:admin -- user@example.com}
docker compose exec -T -u discourse -w /var/www/discourse -e ACCOUNT_EMAIL="$email" forum \
  bundle exec rails runner '
    record = SingleSignOnRecord.find_by(external_email: ENV.fetch("ACCOUNT_EMAIL").strip.downcase)
    abort "Sign in to Community with this Woryx account first." unless record&.user&.active?
    record.user.grant_admin!
    puts "Community admin: #{record.user.username}"
  '
