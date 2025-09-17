import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Typography,
  Chip,
  InputAdornment,
  IconButton,
  Button,
  Alert,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import axios from "axios";
import { base_emp, base_Ip, base_url } from "../../http/services";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
import ShapesLoader from "../../constent/ShapesLoader";
import { ArrowBack, ErrorOutline } from "@mui/icons-material";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: "#f0f4f8",
  fontWeight: "bold",
  textAlign: "center",
  padding: "16px",
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#f9f9f9",
  },
  "&:hover": {
    backgroundColor: "#e3f2fd",
    transition: "background-color 0.3s ease",
  },
  "& .MuiTableCell-root": {
    textAlign: "center",
    padding: "16px",
  },
}));

const EmptyStateContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "3rem",
  backgroundColor: "#f9fafb",
  borderRadius: "12px",
  textAlign: "center",
}));

const Attendance = () => {
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  const fetchdata = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${base_emp}/emp-handler/monitor/all-today-atttendence?organizationCode=${localStorage.getItem(
          "organizationCode"
        )}`
      );
      setData(response.data.result || []);
      localStorage.setItem("empcode", response.data.result?.empCode || "");
    } catch (error) {
      console.error("Error fetching attendance data:", error);
      setError("Failed to load attendance data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const handleClick = (value) => {
    navigate(`/dashboard-hr/details/${value}`);
  };

  const convertSecondsToTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours} hours, ${minutes} minutes, ${seconds} seconds`;
  };
  
  const filteredData = data?.filter((item) => 
    item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.empCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.attendenceStatus?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <ShapesLoader size="large" />
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%" }}>
      <Button
        variant="outlined"
        startIcon={<ArrowBack />}
        onClick={handleBack}
        sx={{ 
          mb: 2, 
          borderRadius: 2,
          boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
          '&:hover': {
            boxShadow: "0 4px 8px rgba(0,0,0,0.12)",
          }
        }}
      >
        Back to List
      </Button>
      
      <Box
        sx={{
          backgroundColor: "#e1e9f1",
          p: 2,
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          boxShadow: "0 3px 6px rgba(0,0,0,0.05)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <CalendarTodayIcon sx={{ mr: 1, color: "#1976d2" }} />
          <Typography variant="h5" fontWeight="bold" color="#333">
            Attendance
          </Typography>
        </Box>
        <TextField
          variant="outlined"
          placeholder="Search by name or status..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "0 3px 5px rgba(0, 0, 0, 0.1)",
            width: "300px",
            '& .MuiOutlinedInput-root': {
              '&.Mui-focused fieldset': {
                borderColor: '#1976d2',
                borderWidth: '2px',
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton onClick={() => setSearchQuery("")}>
                  <ClearIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {error && (
        <Alert 
          severity="error" 
          sx={{ mt: 2, borderRadius: "8px" }}
          action={
            <Button color="inherit" size="small" onClick={fetchdata}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!error && data?.length === 0 && (
        <EmptyStateContainer>
          <ErrorOutline sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No Attendance Data Available
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ maxWidth: "500px", mb: 3 }}>
            There are no attendance records to display for today. Please check back later or contact your administrator if you believe this is an error.
          </Typography>
          <Button 
            variant="contained" 
            color="primary"
            onClick={fetchdata}
            sx={{ 
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(25, 118, 210, 0.25)",
            }}
          >
            Refresh Data
          </Button>
        </EmptyStateContainer>
      )}

      {!error && data?.length > 0 && filteredData?.length === 0 && (
        <EmptyStateContainer>
          <SearchIcon sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No Results Found
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ maxWidth: "500px", mb: 3 }}>
            No attendance records match your search query. Please try a different search term.
          </Typography>
          <Button 
            variant="outlined" 
            color="primary"
            onClick={() => setSearchQuery("")}
            sx={{ borderRadius: "8px" }}
          >
            Clear Search
          </Button>
        </EmptyStateContainer>
      )}

      {!error && filteredData?.length > 0 && (
        <TableContainer
          component={Paper}
          sx={{
            mt: 3,
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            borderRadius: "12px",
            width: "100%",
            overflow: "hidden",
          }}
        >
          <Table aria-label="attendance table">
            <TableHead>
              <TableRow>
                <StyledTableCell>Name</StyledTableCell>
                <StyledTableCell>Date</StyledTableCell>
                <StyledTableCell>Check-In</StyledTableCell>
                <StyledTableCell>Break</StyledTableCell>
                <StyledTableCell>BreakTime</StyledTableCell>
                <StyledTableCell>Check-Out</StyledTableCell>
                <StyledTableCell>Hours</StyledTableCell>
                <StyledTableCell>Status</StyledTableCell>
                <StyledTableCell>Remote Work</StyledTableCell>
                <StyledTableCell>View</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData?.map((item) => (
                <StyledTableRow key={item.id}>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <PersonIcon sx={{ mr: 1, color: "#757575", fontSize: "20px" }} />
                      {item.name}
                    </Box>
                  </TableCell>
                  <TableCell>{item.todayDate}</TableCell>
                  <TableCell>{item.checkIn}</TableCell>
                  <TableCell>{item.noOfBreak}</TableCell>
                  <TableCell>{convertSecondsToTime(item.breakTime)}</TableCell>
                  <TableCell>
                    {item.checkOut == null ? (
                      <Typography variant="body2" sx={{ color: "#9e9e9e", fontStyle: "italic" }}>
                        pending...
                      </Typography>
                    ) : (
                      item.checkOut
                    )}
                  </TableCell>
                  <TableCell>
                    {item.workingHours == null ? (
                      <Typography variant="body2" sx={{ color: "#9e9e9e", fontStyle: "italic" }}>
                        pending...
                      </Typography>
                    ) : (
                      (item.workingHours / 60).toFixed(2)
                    )}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Chip
                        label={item.attendenceStatus}
                        variant="filled"
                        color={
                          item.attendenceStatus === "ONTIME"
                            ? "success"
                            : item.attendenceStatus === "LATE"
                            ? "warning"
                            : "error"
                        }
                        sx={{ 
                          fontWeight: "bold", 
                          borderRadius: "8px",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item.remoteWork ? "Remote" : "In-Office"}
                      variant="outlined"
                      color={item.remoteWork ? "info" : "default"}
                      size="small"
                      sx={{ borderRadius: "8px" }}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleClick(item.empCode)}
                      variant="contained"
                      size="small"
                      sx={{ 
                        fontWeight: "bold", 
                        borderRadius: "8px",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                        '&:hover': {
                          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                        }
                      }}
                    >
                      Details
                    </Button>
                  </TableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default Attendance;