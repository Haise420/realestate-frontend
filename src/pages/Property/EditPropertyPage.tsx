import { AddPropertyWizard } from "../../components/add-property";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

const EditPropertyPage = () => {
  return (
    <>
      <Navbar introFinished={true} config={marketplaceNavbar} />
      <AddPropertyWizard />
    </>
  );
};

export default EditPropertyPage;