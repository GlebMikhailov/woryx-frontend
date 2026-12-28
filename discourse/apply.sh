#!/bin/sh
set -eu
# Copy the theme and the shared brand mark without mounting the frontend in Rails.
COPYFILE_DISABLE=1 tar --format=ustar -cf - discourse/install.rb discourse/common.scss public/icons/woryx-iris.svg |
  docker compose exec -T -u discourse -w /var/www/discourse forum sh -ec '
    dir=$(mktemp -d)
    trap "rm -rf $dir" EXIT
    tar -xf - -C "$dir"
    bundle exec rails runner "$dir/discourse/install.rb"
  '
