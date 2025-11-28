import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import profile1 from "assets/images/profile-1.png";
import profile2 from "assets/images/profile-2.png";
import profile3 from "assets/images/profile-3.png";
import cardImg from "assets/images/cardimgfree.png";
import team1 from "assets/images/team-1.jpg";
import team2 from "assets/images/team-2.jpg";
import colors from "assets/theme/base/colors";
import linearGradient from "assets/theme/functions/linearGradient";

const CourseGallery = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const courses = [
        {
            image: profile1,
            title: "DESIGN",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
        {
            image: profile2,
            title: "DEVELOPMENT",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
        {
            image: profile3,
            title: "MARKETING",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
        {
            image: cardImg,
            title: "DATA SCIENCE",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
        {
            image: team1,
            title: "PHOTOGRAPHY",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
        {
            image: team2,
            title: "BUSINESS",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        },
    ];

    const textVariants = {
        hidden: {
            opacity: 0,
            y: 20,
            scale: 0.95,
            transition: {
                duration: 0.2,
                ease: "easeIn"
            }
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.4,
                delay: 0.15,
                ease: [0.25, 0.1, 0.25, 1]
            }
        }
    };

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                py: 6,
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    maxWidth: '100%',
                    textAlign: 'center',
                    px: 2,
                    mb: 4,
                }}
            >
                <Typography
                    variant="h3"
                    sx={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 600,
                        color: '#FFFFFF',
                        mb: 3,
                    }}
                >
                    Explore Inspiring Courses
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        gap: 2,
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                    }}
                >
                    {["Product Design", "Ux Design", "Web Development", "Mobile Design", "Digital Marketing"].map((tag) => (
                        <Box
                            key={tag}
                            sx={{
                                padding: '10px 24px',
                                borderRadius: '30px',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                background: linearGradient(colors.gradients.card.main, colors.gradients.card.state, colors.gradients.card.deg),
                                backdropFilter: 'blur(120px)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: linearGradient(colors.gradients.card.state, colors.gradients.card.main, colors.gradients.card.deg),
                                    transform: 'translateY(-2px)',
                                    borderColor: 'rgba(255, 255, 255, 0.5)',
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: 'Poppins, sans-serif',
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    color: '#FFFFFF',
                                }}
                            >
                                {tag}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>

            {/* Gallery */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    height: { xs: 'auto', lg: '400px' },
                    flexDirection: { xs: 'column', lg: 'row' },
                    width: '100%',
                    maxWidth: '1280px',
                    mt: 5,
                    px: { xs: 0, md: 2 },
                }}
            >
                {courses.map((course, idx) => (
                    <Box
                        key={idx}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onMouseLeave={() => setActiveIndex(null)}
                        sx={{
                            position: 'relative',
                            flexGrow: 1,
                            transition: 'all 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)',
                            width: { xs: '100%', lg: activeIndex === idx ? '100%' : '224px' },
                            height: { xs: activeIndex === idx ? '400px' : '80px', lg: '400px' },
                            borderRadius: '12px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                        }}
                    >
                        {/* Image */}
                        <Box
                            component="img"
                            src={course.image}
                            alt={`course-${idx}`}
                            sx={{
                                height: '100%',
                                width: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center',
                            }}
                        />

                        {/* Overlay Gradient */}
                        <Box
                            sx={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: '60%',
                                background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, transparent 100%)',
                                pointerEvents: 'none',
                            }}
                        />

                        {/* Premium Vertical Title (Inactive State) */}
                        {activeIndex !== idx && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: { xs: 'translate(-50%, -50%) rotate(0deg)', lg: 'translate(-50%, -50%) rotate(-90deg)' },
                                    transformOrigin: 'center center',
                                    zIndex: 10,
                                    pointerEvents: 'none',
                                    transition: 'all 0.45s cubic-bezier(0.25, 0.1, 0.25, 1)',
                                    opacity: 0.9,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: 'Poppins, sans-serif',
                                        fontSize: { xs: '20px', sm: '24px', md: '28px' },
                                        fontWeight: 700,
                                        color: '#FFFFFF',
                                        letterSpacing: '3px',
                                        textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
                                        whiteSpace: 'nowrap',
                                        textAlign: 'center',
                                        transition: 'all 0.45s cubic-bezier(0.25, 0.1, 0.25, 1)',
                                    }}
                                >
                                    {course.title}
                                </Typography>
                            </Box>
                        )}

                        {/* Animated Horizontal Content (Active State) */}
                        <AnimatePresence>
                            {activeIndex === idx && (
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    variants={textVariants}
                                    style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        padding: '32px 24px',
                                        zIndex: 10,
                                    }}
                                >
                                    {/* Horizontal Title */}
                                    <Typography
                                        sx={{
                                            fontFamily: 'Poppins, sans-serif',
                                            fontSize: { xs: '24px', md: '36px' },
                                            fontWeight: 700,
                                            color: '#FFFFFF',
                                            marginBottom: '12px',
                                            letterSpacing: '1px',
                                            textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                                        }}
                                    >
                                        {course.title}
                                    </Typography>

                                    {/* Description */}
                                    <Typography
                                        sx={{
                                            fontFamily: 'Poppins, sans-serif',
                                            fontSize: '14px',
                                            fontWeight: 400,
                                            color: 'rgba(255, 255, 255, 0.9)',
                                            lineHeight: 1.6,
                                            maxWidth: '500px',
                                            marginBottom: '20px',
                                        }}
                                    >
                                        {course.description}
                                    </Typography>

                                    {/* View Button */}
                                    <Button
                                        variant="contained"
                                        sx={{
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            backdropFilter: 'blur(10px)',
                                            color: '#FFFFFF',
                                            fontFamily: 'Poppins, sans-serif',
                                            fontSize: '13px',
                                            fontWeight: 600,
                                            padding: '10px 24px',
                                            borderRadius: '25px',
                                            textTransform: 'none',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            '&:hover': {
                                                background: 'rgba(255, 255, 255, 0.3)',
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                                            },
                                            transition: 'all 0.3s ease',
                                        }}
                                    >
                                        👁️ View
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Box>
                ))}
            </Box>
        </Box >
    );
};

export default CourseGallery;
