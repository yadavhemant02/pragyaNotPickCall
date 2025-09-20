import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Typography,
  Paper,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Button,
  Chip,
  Avatar,
  InputAdornment,
  CircularProgress,
  IconButton,
  Fade,
  useTheme,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  FilterList as FilterIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
} from "@mui/icons-material";
import { base_identity } from "../../../http/services";
import MemberDetailsDialog from "./MemberDetailsDialog";

const ApplicationManager = () => {
  const theme = useTheme();
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [organizationCode, setOrganizationCode] = useState("CKD%20");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Function to fetch assignment status
  const fetchAssignmentStatus = async () => {
    try {


      console.log("lllllllllllllllllll")
      const managerCode = localStorage.getItem('empCode');
      console.log("000000000000000000000")
      // if (!managerCode) {
      //   console.error("Manager code not found in localStorage");
      //   return;
      // }

      console.log("uuuuuuuuuuuuuuuuuuuuu")
      
      const response = await axios.get(
        `${base_identity}/identity-handler/auth/get-all-member/of-orgnazation?organizationCode=${localStorage.getItem("organizationCode")}`,
        {
          headers: {
            accept: "*/*",
          },
        }
      );
      
      const assignmentData = await fetchAssignmentData(managerCode);
      
      // Map the assigned status to the members
      const membersWithAssignedStatus = response.data.map(member => {
        const isAssigned = assignmentData.some(assignment => 
          assignment.empCode === member.empCode
        );
        return {
          ...member,
          assigned: isAssigned
        };
      });
      
      setMembers(membersWithAssignedStatus);
      setFilteredMembers(membersWithAssignedStatus);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching members:", err);
      setError("Failed to load members. Please try again later.");
      setLoading(false);
    }
  };
  
  const fetchAssignmentData = async (managerCode) => {
    
    return new Promise(resolve => {
      // Simulate API delay
      setTimeout(() => {
        resolve([
          { managerCode, empCode: members[0]?.empCode || 'EMP001' },
          { managerCode, empCode: members[2]?.empCode || 'EMP003' },
        ]);
      }, 300);
    });
  };

  useEffect(() => {
    fetchAssignmentStatus();
  }, [organizationCode]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredMembers(members);
    } else {
      const filtered = members.filter(
        (member) =>
          member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.empCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMembers(filtered);
    }
  }, [searchTerm, members]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleOpenDialog = (member) => {
    setSelectedMember(member);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedMember(null);
  };
  
  // Handle successful assignment
  const handleAssignSuccess = (empCode) => {
    const updatedMembers = members.map(member => {
      if (member.empCode === empCode) {
        return { ...member, assigned: true };
      }
      return member;
    });
    
    setMembers(updatedMembers);
    setFilteredMembers(updatedMembers);
    
    // Show success message
    setSnackbarMessage(`${selectedMember?.name || 'Employee'} successfully assigned as Application Manager`);
    setSnackbarOpen(true);
  };

  // Function to get initials from a name
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("");
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{ backgroundColor: theme.palette.background.default }}
      >
        <CircularProgress size={60} thickness={4} color="primary" />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{ backgroundColor: theme.palette.background.default }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            maxWidth: 500,
            textAlign: "center",
            borderRadius: 2,
          }}
        >
          <Typography variant="h5" color="error" gutterBottom>
            Error
          </Typography>
          <Typography variant="body1" paragraph>
            {error}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => window.location.reload()}
            sx={{ borderRadius: 28 }}
          >
            Retry
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: "auto",
        p: 3,
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Fade in={true} timeout={800}>
        <Box>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={4}
          >
            <Typography
              variant="h4"
              component="h1"
              fontWeight="bold"
              color="primary"
              sx={{
                letterSpacing: "0.5px",
                position: "relative",
                "&:after": {
                  content: '""',
                  position: "absolute",
                  bottom: "-8px",
                  left: 0,
                  width: "60px",
                  height: "4px",
                  backgroundColor: theme.palette.primary.main,
                  borderRadius: "2px",
                },
              }}
            >
             Operations Manager
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {/* Enhanced Search Bar - Reduced Width */}
            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{
                  p: 0.5,
                  mb: { xs: 2, md: 0 },
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 8px 16px 0 rgba(0,0,0,0.1)",
                  },
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Search by name, email, or code..."
                  variant="standard"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  InputProps={{
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start" sx={{ ml: 2 }}>
                        <SearchIcon color="primary" />
                      </InputAdornment>
                    ),
                    sx: {
                      py: 1,
                      fontSize: "1rem",
                    },
                  }}
                />
              </Paper>
            </Grid>
          </Grid>

          {/* Members List */}
          <Paper
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              transition: "all 0.3s",
              mt: 3,
              "&:hover": {
                boxShadow: "0 12px 24px 0 rgba(0,0,0,0.1)",
              },
            }}
          >
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor:" #4372C8",
                    }}
                  >
                    <TableCell 
                      sx={{ 
                        fontWeight: "bold", 
                        color: theme.palette.primary.contrastText,
                        fontSize: "1rem"
                      }}
                    >
                      Employee
                    </TableCell>
                    <TableCell 
                      sx={{ 
                        fontWeight: "bold", 
                        color: theme.palette.primary.contrastText,
                        fontSize: "1rem" 
                      }}
                    >
                      Contact
                    </TableCell>
                    <TableCell 
                      sx={{ 
                        fontWeight: "bold", 
                        color: theme.palette.primary.contrastText,
                        fontSize: "1rem" 
                      }}
                      align="center"
                    >
                      Assigned
                    </TableCell>
                    <TableCell 
                      sx={{ 
                        fontWeight: "bold", 
                        color: theme.palette.primary.contrastText,
                        fontSize: "1rem" 
                      }}
                      align="center"
                    >
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredMembers.length > 0 ? (
                    filteredMembers.map((member) => (
                      <TableRow
                        key={member.id}
                        hover
                        sx={{
                          "&:hover": {
                            backgroundColor: theme.palette.action.hover,
                          },
                        }}
                      >
                        <TableCell>
                          <Box display="flex" alignItems="center">
                            <Avatar
                              sx={{
                                bgcolor: theme.palette.primary.light,
                                color: theme.palette.primary.contrastText,
                                fontWeight: "bold",
                                width: 40,
                                height: 40,
                              }}
                            >
                              {getInitials(member.name)}
                            </Avatar>
                            <Box ml={2}>
                              <Typography variant="body1" fontWeight="medium">
                                {member.name}
                              </Typography>
                              <Typography variant="body2" color="textSecondary">
                                {member.empCode}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {member.email}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {member.mobileNumber}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {member.manager !=""? (
                              <>
                                <CheckCircleIcon
                                  fontSize="small"
                                  sx={{ color: "success.main", mr: 0.5 }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{ color: "success.main", fontWeight: "medium" }}
                                >
                                  Assigned
                                </Typography>
                              </>
                            ) : (
                              <>
                                <CancelIcon
                                  fontSize="small"
                                  sx={{ color: "error.main", mr: 0.5 }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{ color: "error.main", fontWeight: "medium" }}
                                >
                                  Unassigned
                                </Typography>
                              </>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            startIcon={<ViewIcon />}
                            onClick={() => handleOpenDialog(member)}
                            sx={{
                              borderRadius: "20px",
                              textTransform: "none",
                              minWidth: "100px",
                            }}
                          >
                            Assign
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <Typography color="textSecondary">
                          No members found. Try a different search term.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <Box
              sx={{
                p: 2,
                borderTop: `1px solid ${theme.palette.divider}`,
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Typography variant="body2" color="textSecondary" mr={2}>
                Showing {filteredMembers.length} of {members.length} members
              </Typography>
            </Box>
          </Paper>

          {/* Member Details Dialog */}
          <MemberDetailsDialog
            open={dialogOpen}
            handleClose={handleCloseDialog}
            organizationCode={organizationCode}
            member={selectedMember}
            onAssignSuccess={handleAssignSuccess}
          />

          {/* Success Snackbar */}
          <Snackbar
            open={snackbarOpen}
            autoHideDuration={4000}
            onClose={() => setSnackbarOpen(false)}
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          >
            <Alert 
              onClose={() => setSnackbarOpen(false)} 
              severity="success" 
              variant="filled"
              sx={{ width: '100%' }}
            >
              {snackbarMessage}
            </Alert>
          </Snackbar>
        </Box>
      </Fade>
    </Box>
  );
};

export default ApplicationManager; 