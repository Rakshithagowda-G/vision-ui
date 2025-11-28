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
import { Table as MuiTable } from "@mui/material";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiBadge from "components/VuiBadge";

// Billing page components
// import Bill from "layouts/billing/components/Bill";

function BillingInformation() {
  return (
    <Card id="delete-account" sx={{ height: "100%" }}>
      <VuiBox mb="28px">
        <VuiTypography variant="lg" color="white" fontWeight="bold">
          Fee Breakdown
        </VuiTypography>
      </VuiBox>
      <VuiBox>
        <TableContainer>
          <MuiTable>
            <VuiBox component="thead">
              <TableRow>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">CATEGORY</VuiBox>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">AMOUNT</VuiBox>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">PAID</VuiBox>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">PENDING</VuiBox>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">DUE DATE</VuiBox>
                <VuiBox component="th" color="text" fontSize="10px" fontWeight="bold" opacity={0.7} borderBottom="1px solid #56577a" py={1.5} pl={1} pr={1} textAlign="left">STATUS</VuiBox>
              </TableRow>
            </VuiBox>
            <TableBody>
              {[
                { category: "Tuition Fee", amount: "₹15,000", paid: "₹15,000", pending: "₹0", dueDate: "2024-01-15", status: "Paid" },
                { category: "Sports Fee", amount: "₹2,000", paid: "₹2,000", pending: "₹0", dueDate: "2024-01-15", status: "Paid" },
                { category: "Lab Fee", amount: "₹3,000", paid: "₹3,000", pending: "₹0", dueDate: "2024-01-15", status: "Paid" },
                { category: "Library Fee", amount: "₹1,000", paid: "₹1,000", pending: "₹0", dueDate: "2024-01-15", status: "Paid" },
                { category: "Activity Fee", amount: "₹2,000", paid: "₹0", pending: "₹2,000", dueDate: "2024-01-31", status: "Pending" },
                { category: "Examination Fee", amount: "₹3,000", paid: "₹0", pending: "₹3,000", dueDate: "2024-01-31", status: "Pending" },
              ].map((row, index) => (
                <TableRow key={index}>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiTypography variant="button" color="white" fontWeight="medium">{row.category}</VuiTypography>
                  </VuiBox>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiTypography variant="button" color="text" fontWeight="regular">{row.amount}</VuiTypography>
                  </VuiBox>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiTypography variant="button" color="success" fontWeight="bold">{row.paid}</VuiTypography>
                  </VuiBox>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiTypography variant="button" color="error" fontWeight="bold">{row.pending}</VuiTypography>
                  </VuiBox>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiTypography variant="button" color="text" fontWeight="regular">{row.dueDate}</VuiTypography>
                  </VuiBox>
                  <VuiBox component="td" py={1.5} pl={1} pr={1} borderBottom="1px solid #56577a">
                    <VuiBadge
                      variant="standard"
                      badgeContent={row.status}
                      color={row.status === "Paid" ? "success" : "error"}
                      size="xs"
                      container
                      sx={({ palette: { white, success, error } }) => ({
                        background: row.status === "Paid" ? success.main : error.main,
                        color: white.main,
                        borderRadius: "8px",
                        padding: "4px 8px",
                      })}
                    />
                  </VuiBox>
                </TableRow>
              ))}
            </TableBody>
          </MuiTable>
        </TableContainer>
      </VuiBox>
    </Card>
  );
}

export default BillingInformation;
