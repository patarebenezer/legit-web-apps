cur_dir=$(dirname $0)

temp_dir=$cur_dir

cd $cur_dir/../

echo "Please Input your package name: "
read packagename

cd $packagename

echo "Creating package module: "

echo "Please input your source name generated ex: middleware-home"
read source

replace_source="$(echo "$source" | sed 's/-/\//g')"

echo "packages name ex : @middleware/apis - if you want to ignore press enter, we will make the default to @$replace_source"
read packagesname

echo "author name ex : legit-dev"
read author

echo "please input your eslint root ex: "../../apps/middleware/.eslintrc.js" - if you want to ignore press enter, we will make the default to ["custom"]"
read eslintroot

echo "Please wait until the module creation is complete"

echo "creating source directory"
mkdir $source

echo "Change to your source directory"
cd $source

echo "creating src folder"
mkdir src

echo "creating index.ts file"
touch src/index.ts

package_temp_dir=$packagename/$source

echo "creating file .eslintrc.js"
bash ../../$temp_dir/eslint-generate.sh $eslintroot $package_temp_dir

echo "creating file .gitignore"
bash ../../$temp_dir/git-ignore-generate.sh

author_file="$author"

echo "creating file package.json"
bash ../../$temp_dir/package_json_generate.sh "$author_file" $packagesname $replace_source

echo "creating file tsconfig.json"
bash ../../$temp_dir/tsconfig_generate.sh

echo "creating file tsup.config.ts"
bash  ../../$temp_dir/tsup_config_generate.sh

echo "All file successfully generated.... Happy Coding 🧑🏻‍💻🦸🏻‍♂️✨"
echo -e "\033[1;36mB-)\033[0m"






