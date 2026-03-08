

import React from "react";



import Mobiles from "./Mobiles"
import Computer from "./Computer";
import Watch from "./Watch";
import TV from "./TV";
import Fridge from "./Fridge";
import Books from "./Books";
import Furniture from "./Furniture";
import Kitchen from "./Kitchen";
import Men from "./Men";
import Women from "./Women";
import Speakers from "./Speakers";
import AC from "./AC"

const Products = () => {
  return (
    <div>
      <Mobiles />
      <Computer />
      <Watch />
      <Men />
      <Women />
      <Furniture />
      <AC />
      <Kitchen />

      <TV />
      <Fridge />
      <Speakers />
      <Books />
    </div>
  );
};

export default Products;