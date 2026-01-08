extend_module="$1"

if [ -z "$extend_module" ]; then
    extend_module="['custom']"
fi

eslint_content='module.exports = {
  extends: "'$extend_module'"
}'

echo "$eslint_content" > .eslintrc.js