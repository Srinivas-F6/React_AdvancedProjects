import { Box, Paper, TextField, Stack, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Link } from '@mui/material';
import { useState } from 'react';
export function Registration() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'whitesmoke'

      }}
    >
      {/* Left Image */}
      <div style={{marginBottom:'60px'}}>
        <img
        src="./registration.png"
        alt="Register"
        height={500}
      />
      </div>
      

      {/* Register Card */}
      <Paper
        elevation={10}
        sx={{
          marginTop: -10,
          width: 420,
          padding: 4,
          borderRadius: 3,
          backgroundColor: 'ffffff',
          fontWeight: 'bold',
          color: 'black'
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1}>
          {/* Title */}
          <Typography variant="h4" fontWeight="bold" textAlign="center" color='blue'>
            Create Account
          </Typography>

          <Typography variant="body2" color="text.secondary" textAlign="center">
            Sign up to get started
          </Typography>
          </Stack>

          <TextField
            required
            label="Full Name"
            type="text"
            variant="standard"
            fullWidth
            // sx={{blackBigTextField}}
          />


          {/* Email */}
          <TextField
            required
            label="Email"
            type="email"
            variant="standard"
            fullWidth
          />

          {/* Password */}
          <TextField
            required
            label="Password"
            type="password"
            variant="standard"
            fullWidth
          />

          {/* Confirm Password */}
          <TextField
            required
            label="Confirm Password"
            type="password"
            variant="standard"
            fullWidth
            sx={{
              input: {
                color: 'black'
              }

            }}
          />

          {/* Register Button */}
          <Button
            variant="contained"
            size="large"
            sx={{
              mt: 2,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #000000ff, #000000ff)',
            }}
          >
            Register
          </Button>

          {/* Footer Text */}
          <Typography variant="body2" textAlign="center" color='black'>
            Already have an account?{" "}
            <Link
              component={RouterLink}
              to="/login"
              color="black"
              underline="none"
            >
              Login
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
