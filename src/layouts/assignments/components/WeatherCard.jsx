import React from 'react';
import { Box, Card, Typography } from '@mui/material';

const WeatherCard = ({
    title = "12",
    label = "Total Assignments",
    icon,
    gradientStart = "#0f1535",
    gradientEnd = "#1a1f3a"
}) => {
    return (
        <Card
            sx={{
                background: `linear-gradient(127.09deg, ${gradientStart} 19.41%, ${gradientEnd} 76.65%)`,
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '18px',
                height: '110px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 27px 0 rgba(0, 0, 0, 0.05)',
            }}
        >
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                <Box display="flex" flexDirection="column">
                    <Typography
                        variant="caption"
                        fontWeight="medium"
                        sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#FFFFFF',
                            opacity: 0.9,
                            fontSize: '12px',
                            mb: 0.5
                        }}
                    >
                        {label}
                    </Typography>
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        sx={{
                            fontFamily: 'Poppins, sans-serif',
                            fontSize: '24px',
                            color: '#FFFFFF',
                            opacity: 1
                        }}
                    >
                        {title}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        width: '45px',
                        height: '45px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#0075FF',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                        color: '#FFFFFF', // Ensure icon inherits white
                        '& svg': {
                            fill: '#FFFFFF',
                            stroke: '#FFFFFF',
                            color: '#FFFFFF'
                        }
                    }}
                >
                    {icon}
                </Box>
            </Box>
        </Card>
    );
};

export default WeatherCard;
