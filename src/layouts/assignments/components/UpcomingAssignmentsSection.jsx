/*!
=========================================================
* Vision UI Free React - v1.0.0
=========================================================
*/

import Card from "@mui/material/Card";
import { motion } from "framer-motion";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiButton from "components/VuiButton";

// React Icons
import { IoCalendarOutline, IoTimeOutline } from "react-icons/io5";
import { Calculator, Settings, BookOpen, Building2, Palette } from "lucide-react";

function UpcomingAssignmentsSection() {
  const upcomingAssignments = [
    {
      id: 1,
      title: "Multiplication Practice",
      subject: "Mathematics",
      dueDate: "Tomorrow",
      dueTime: "11:59 PM",
      icon: Calculator,
      iconColor: "#ef4444",
      iconBg: "#fef2f2",
      priority: "high",
    },
    {
      id: 2,
      title: "Solar System Project",
      subject: "Science",
      dueDate: "3 days",
      dueTime: "3:00 PM",
      icon: Settings,
      iconColor: "#a855f7",
      iconBg: "#faf5ff",
      priority: "medium",
    },
    {
      id: 3,
      title: "Story Writing",
      subject: "English",
      dueDate: "5 days",
      dueTime: "5:00 PM",
      icon: BookOpen,
      iconColor: "#3b82f6",
      iconBg: "#eff6ff",
      priority: "low",
    },
  ];

  const getPriorityColor = (priority) => {
    const colors = {
      high: "#ef4444",
      medium: "#f59e0b",
      low: "#22c55e",
    };
    return colors[priority] || colors.medium;
  };

  return (
    <Card
      sx={{
        height: "100%",
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      }}
    >
      <VuiBox p={3}>
        <VuiBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <VuiTypography variant="h4" color="white" fontWeight="bold">
            Upcoming
          </VuiTypography>
          <VuiButton
            variant="text"
            color="text"
            size="small"
            sx={{
              color: "#3b82f6",
              "&:hover": {
                backgroundColor: "rgba(59, 130, 246, 0.1)",
              },
            }}
          >
            View All
          </VuiButton>
        </VuiBox>

        <VuiBox display="flex" flexDirection="column" gap={3} position="relative">
          {/* Timeline Line */}
          <VuiBox
            sx={{
              position: "absolute",
              left: "24px",
              top: "20px",
              bottom: "20px",
              width: "2px",
              background: "linear-gradient(to bottom, #3b82f6, rgba(59, 130, 246, 0.1))",
              zIndex: 0,
            }}
          />

          {upcomingAssignments.map((assignment, index) => {
            const IconComponent = assignment.icon;
            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <VuiBox
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {/* Icon */}
                  <VuiBox
                    sx={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#0f172a",
                      border: `2px solid ${getPriorityColor(assignment.priority)}`,
                      boxShadow: assignment.priority === "high" ? `0 0 15px ${getPriorityColor(assignment.priority)}` : "none",
                      animation: assignment.priority === "high" ? "pulse 2s infinite" : "none",
                      "@keyframes pulse": {
                        "0%": { boxShadow: `0 0 0 0 rgba(239, 68, 68, 0.4)` },
                        "70%": { boxShadow: `0 0 0 10px rgba(239, 68, 68, 0)` },
                        "100%": { boxShadow: `0 0 0 0 rgba(239, 68, 68, 0)` },
                      },
                    }}
                  >
                    <IconComponent size={20} color={getPriorityColor(assignment.priority)} />
                  </VuiBox>

                  {/* Content Card */}
                  <VuiBox
                    sx={{
                      flex: 1,
                      p: 2,
                      borderRadius: "16px",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        background: "rgba(255, 255, 255, 0.08)",
                        transform: "translateX(5px)",
                      },
                    }}
                  >
                    <VuiBox display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                      <VuiBox>
                        <VuiTypography variant="button" color="white" fontWeight="bold" display="block">
                          {assignment.title}
                        </VuiTypography>
                        <VuiTypography variant="caption" color="text" fontWeight="medium">
                          {assignment.subject}
                        </VuiTypography>
                      </VuiBox>
                      <VuiBox
                        sx={{
                          px: 1,
                          py: 0.5,
                          borderRadius: "6px",
                          backgroundColor: `${getPriorityColor(assignment.priority)}20`,
                        }}
                      >
                        <VuiTypography
                          variant="caption"
                          color={getPriorityColor(assignment.priority)}
                          fontWeight="bold"
                          fontSize="10px"
                          textTransform="uppercase"
                        >
                          {assignment.priority}
                        </VuiTypography>
                      </VuiBox>
                    </VuiBox>

                    <VuiBox display="flex" gap={2} alignItems="center" mt={2}>
                      <VuiBox display="flex" alignItems="center" gap={0.5}>
                        <IoCalendarOutline size={14} color="#9ca3af" />
                        <VuiTypography variant="caption" color="text" fontSize="12px">
                          {assignment.dueDate}
                        </VuiTypography>
                      </VuiBox>
                      <VuiBox display="flex" alignItems="center" gap={0.5}>
                        <IoTimeOutline size={14} color="#9ca3af" />
                        <VuiTypography variant="caption" color="text" fontSize="12px">
                          {assignment.dueTime}
                        </VuiTypography>
                      </VuiBox>
                    </VuiBox>
                  </VuiBox>
                </VuiBox>
              </motion.div>
            );
          })}
        </VuiBox>
      </VuiBox>
    </Card>
  );
}

export default UpcomingAssignmentsSection;


