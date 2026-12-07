#!/bin/bash
# ------------------------------------------------------------
# The Dublin Table – download the photographs into images/
# Run once from the project folder:  bash download-images.sh
# Photos: Unsplash (https://unsplash.com), Unsplash Licence.
# ------------------------------------------------------------

cd "$(dirname "$0")" || exit 1
mkdir -p images
ok=0; fail=0

download() {
  # $1 = file name, $2 = Unsplash photo id
  if curl -fsSL "https://images.unsplash.com/photo-$2?auto=format&fit=crop&w=1000&q=72&fm=jpg" -o "images/$1.jpg"; then
    echo "OK    images/$1.jpg"; ok=$((ok+1))
  else
    echo "ERROR images/$1.jpg"; fail=$((fail+1))
  fi
}

download hero-steak 1600891964092-4316c288032e
download dining-room 1766832255363-c9f060ade8b0
download seafood-chowder 1560684352-8497838a2229
download soup-of-the-day 1612031407023-402c2fbdb780
download garden-salad 1540420773420-3366772f4999
download seared-trout 1792460238254-692ed9bbceac
download risotto 1476124369491-e7addf5db371
download cheesecake 1754908886530-2bf8025e860f
download raspberry-tart 1574198998217-deedebc22a4a
download berry-crumble 1667980971845-37b64d73f264
download chef-garnishing 1775497950035-38677f62bb3e
download seared-steak 1588168333986-5078d3ae3976
download chef-sauce 1663530761401-15eefb544889
download roasted-fish 1764150673466-da28d5d5ad5d
download table-setting 1751011983324-fe9d30fe9efd
download evening-lights 1631615535272-1106aa1b3854
download wine-glasses 1574966739987-65e38db0f7ce

echo ""
echo "Downloaded: $ok   Failed: $fail   (expected 17)"
