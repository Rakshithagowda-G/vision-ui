/*!

=========================================================
* Vision UI Free React - v1.0.0
=========================================================

* Product Page: https://www.creative-tim.com/product/vision-ui-free-react
* Copyright 2021 Creative Tim (https://www.creative-tim.com/)
* Licensed under MIT (https://github.com/creativetimofficial/vision-ui-free-react/blob/master LICENSE.md)

* Design and Coded by Simmmple & Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiAlert from "components/VuiAlert";

function PaymentMethod() {
  return (
    <Card id="delete-account" sx={{ height: "100%" }}>
      <VuiAlert color="error">
        <VuiBox display="flex" flexDirection="column">
          <VuiBox display="flex" alignItems="center" mb={1}>
            <Icon sx={{ color: "white", mr: 1 }}>error</Icon>
            <VuiTypography variant="h6" color="white" fontWeight="bold">
              Pending Payment
            </VuiTypography>
          </VuiBox>
          <VuiTypography variant="button" color="white" fontWeight="regular">
            You have ₹5,000 pending. Please make the payment by January 31, 2024 to avoid late fees.
          </VuiTypography>
        </VuiBox>
      </VuiAlert>
    </Card>
  );
}

export default PaymentMethod;
