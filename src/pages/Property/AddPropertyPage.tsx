import { AddPropertyWizard } from "../../components/add-property";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

const AddPropertyPage = () => {
  return (
    <>
      <Navbar introFinished={true} config={marketplaceNavbar} />
      <AddPropertyWizard />
    </>
  );
};

export default AddPropertyPage;