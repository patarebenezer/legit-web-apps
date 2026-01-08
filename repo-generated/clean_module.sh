echo "clean module, select your module cleaned"

echo "Please select a folder:"
select folder in */; do
  if [[ -n $folder ]]; then
    selected_folder="$folder"
    break
  else
    echo "Invalid selection, please try again."
  fi
done

echo "You selected package: $selected_folder"

echo "Please select a module:"
select folder in $selected_folder*; do
  if [[ -n $folder ]]; then
    selected_folder2="$PWD/$folder"
    break
  else
    echo "Invalid selection, please try again."
  fi
done

echo "You selected module: $selected_folder2"

echo "process cleaning module" 
yarn --cwd $selected_folder2 clean

echo "Cleaning module successfully, waiting to reinstall module"
yarn install

echo "Successfully clean module 🧑🏻‍💻🦸🏻‍♂️✨"
