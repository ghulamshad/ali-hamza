"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Divider,
  Paper,
  useTheme,
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Campaign,
  Assessment,
  Build,
  Email,
  PlayArrow,
  CheckCircle,
  TrendingUp,
  Analytics,
  School,
  ExpandMore,
  QuestionAnswer,
  Groups,
  Speed,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { faqItems, linkedInUrl } from "./seo-data";

const LINKEDIN_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const services = [
  {
    icon: <Assessment fontSize="large" color="primary" />,
    title: "Free Google Ads audit",
    description:
      "I review your account structure, keywords, ads, landing pages, and tracking. You get a short report with clear next steps—no obligation.",
  },
  {
    icon: <Build fontSize="large" color="primary" />,
    title: "Campaign setup",
    description:
      "From goal and keyword research to live campaigns: Search (and optionally Display/YouTube) with conversion tracking and a simple optimization plan.",
  },
  {
    icon: <TrendingUp fontSize="large" color="primary" />,
    title: "Ongoing management",
    description:
      "Regular optimization, reporting, and strategy—so you focus on your business while your ads keep generating leads and sales.",
  },
  {
    icon: <School fontSize="large" color="primary" />,
    title: "Consultation & training",
    description:
      "One-off strategy calls or team training on Google Ads—structure, bidding, tracking, and best practices.",
  },
];

const capabilities = [
  "Search, Display, YouTube, and Shopping campaigns",
  "Lead generation and conversion optimization",
  "Tracking, Quality Score, and bid strategies",
  "Scaling and fixing underperforming accounts",
];

const processSteps = [
  { title: "Discover", body: "We align on goals, audience, and KPIs.", icon: <Analytics fontSize="large" /> },
  { title: "Strategy", body: "Keyword research, structure, and tracking plan.", icon: <Campaign fontSize="large" /> },
  { title: "Launch", body: "Campaigns go live with conversion tracking.", icon: <Build fontSize="large" /> },
  { title: "Optimize", body: "Ongoing tests and scaling based on data.", icon: <TrendingUp fontSize="large" /> },
];

const whyChoose = [
  "90-day educational content so you understand the work",
  "Transparent reporting and clear next steps",
  "Focus on ROI and conversion, not vanity metrics",
  "Experience across Search, Display, YouTube, and Shopping",
];

const outcomes = [
  { label: "Leads & sales", value: "Driven by data" },
  { label: "Wasted spend", value: "Reduced" },
  { label: "Scale", value: "Sustainable" },
];

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Free audit", href: "#audit" },
];

export default function Home() {
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up("sm"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }} component="div">
      <a
        href="#main-content"
        style={{
          position: "absolute",
          left: "-9999px",
          zIndex: 9999,
          padding: theme.spacing(1.5, 2),
          background: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          fontWeight: 600,
          borderRadius: 4,
        }}
        className="skip-link"
      >
        Skip to main content
      </a>

      <Paper
        component="header"
        role="banner"
        elevation={0}
        square
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          position: "sticky",
          top: 0,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="lg" disableGutters sx={{ px: { xs: 2, sm: 3 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ py: { xs: 1.5, sm: 2 }, minHeight: 56 }}
            component="nav"
            aria-label="Primary navigation"
          >
            <Typography variant="h6" component="span" fontWeight={700} sx={{ fontSize: { xs: "1.1rem", sm: "1.25rem" } }}>
              Ali Hamza
            </Typography>

            {isSm ? (
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                {navLinks.map((link) => (
                  <Button
                    key={link.href}
                    component="a"
                    href={link.href}
                    size="medium"
                    sx={{
                      textTransform: "none",
                      minHeight: 44,
                      px: 1.5,
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
                <Button
                  component="a"
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="medium"
                  sx={{ minWidth: 44, minHeight: 44, p: 1 }}
                  aria-label="LinkedIn profile"
                >
                  {LINKEDIN_ICON}
                </Button>
                <Button
                  component="a"
                  href="#audit"
                  variant="contained"
                  size="medium"
                  startIcon={<Email />}
                  sx={{ textTransform: "none", minHeight: 44, px: 2 }}
                >
                  Free audit
                </Button>
              </Stack>
            ) : (
              <>
                <Button
                  component="a"
                  href="#audit"
                  variant="contained"
                  size="small"
                  sx={{ textTransform: "none", minHeight: 40, px: 1.5 }}
                >
                  Free audit
                </Button>
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open menu"
                  sx={{ ml: 0.5 }}
                  size="medium"
                >
                  <MenuIcon />
                </IconButton>
              </>
            )}
          </Stack>
        </Container>
      </Paper>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            width: "min(320px, 100vw)",
            bgcolor: "background.paper",
            borderLeft: 1,
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 2, borderBottom: 1, borderColor: "divider", flexShrink: 0 }}>
          <Typography variant="subtitle1" fontWeight={600}>Menu</Typography>
          <IconButton onClick={closeDrawer} aria-label="Close menu" size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
        <List sx={{ py: 2, px: 1, flex: 1 }}>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton component="a" href={link.href} onClick={closeDrawer} sx={{ minHeight: 48, borderRadius: 1 }}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton component="a" href={linkedInUrl} target="_blank" rel="noopener noreferrer" onClick={closeDrawer} sx={{ minHeight: 48, borderRadius: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>{LINKEDIN_ICON}</ListItemIcon>
              <ListItemText primary="LinkedIn" />
            </ListItemButton>
          </ListItem>
        </List>
        <Box sx={{ p: 2, pt: 0, mt: "auto" }}>
          <Button
            component="a"
            href="#audit"
            variant="contained"
            fullWidth
            startIcon={<Email />}
            onClick={closeDrawer}
            sx={{ py: 1.5, textTransform: "none" }}
          >
            Get free audit
          </Button>
        </Box>
      </Drawer>

      <Box component="main" id="main-content" tabIndex={-1}>
        {/* Hero with profile image */}
        <Paper
          component="section"
          elevation={0}
          square
          aria-labelledby="hero-heading"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            py: { xs: 5, sm: 6, md: 8 },
          }}
          data-aos="fade-down"
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignItems="center"
              justifyContent="center"
              spacing={{ xs: 3, md: 4 }}
              sx={{ textAlign: { xs: "center", md: "left" } }}
            >
              <Box
                sx={{
                  position: "relative",
                  flexShrink: 0,
                  width: { xs: 120, sm: 140, md: 160 },
                  height: { xs: 120, sm: 140, md: 160 },
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: 3,
                  borderColor: "primary.main",
                }}
              >
                <Image
                  src="/ali-hamza.jpg"
                  alt="Ali Hamza – Google Ads Specialist"
                  fill
                  sizes="(max-width: 600px) 120px, (max-width: 960px) 140px, 160px"
                  priority
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Box maxWidth={560}>
                <Typography
                  id="hero-heading"
                  variant="h3"
                  component="h1"
                  fontWeight={700}
                  gutterBottom
                  sx={{ fontSize: { xs: "1.75rem", sm: "2rem", md: "2.5rem" } }}
                >
                  Ali Hamza
                </Typography>
                <Typography
                  variant="h6"
                  component="p"
                  color="primary.main"
                  fontWeight={600}
                  gutterBottom
                  sx={{ fontSize: { xs: "1rem", sm: "1.1rem" } }}
                >
                  Google Ads Specialist
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 2, mb: 3, fontSize: { xs: "0.95rem", sm: "1rem" } }}>
                  I help business owners and marketing teams get more leads and
                  sales from Google Ads—through better structure, tracking, and
                  optimization.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  flexWrap="wrap"
                  justifyContent={{ xs: "center", md: "flex-start" }}
                  useFlexGap
                >
                  <Button
                    component="a"
                    href="#audit"
                    variant="contained"
                    size="large"
                    startIcon={<Email />}
                    sx={{ px: 3, py: 1.5, minHeight: 48 }}
                  >
                    Get a free Google Ads audit
                  </Button>
                  <Button
                    component="a"
                    href="#services"
                    variant="outlined"
                    size="large"
                    sx={{ px: 3, py: 1.5, minHeight: 48 }}
                  >
                    See services
                  </Button>
                  <Button
                    component="a"
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    size="large"
                    startIcon={<Box sx={{ display: "flex", alignItems: "center" }}>{LINKEDIN_ICON}</Box>}
                    sx={{ px: 3, py: 1.5, minHeight: 48 }}
                    aria-label="Connect on LinkedIn"
                  >
                    LinkedIn
                  </Button>
                </Stack>
              </Box>
            </Stack>
          </Container>
        </Paper>

        {/* About / What I do + image */}
        <Box
          component="section"
          id="about"
          aria-labelledby="about-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 } }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: { xs: 3, md: 4 },
                alignItems: "center",
              }}
            >
              <Box sx={{ order: { xs: 2, md: 1 } }} data-aos="fade-up">
                <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                  <Campaign color="primary" aria-hidden />
                  <Typography id="about-heading" variant="h5" component="h2" fontWeight={600} sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
                    What I do
                  </Typography>
                </Stack>
                <Typography variant="body1" color="text.secondary" paragraph>
                  I run practical Google Ads tutorials and strategies on YouTube
                  and Facebook—a full 90-day plan covering foundations, advanced
                  campaigns, and client acquisition. The goal is simple: you learn
                  how to run or hire for profitable campaigns, and when you’re
                  ready, we can work together on an audit, setup, or ongoing
                  management.
                </Typography>
                <Stack spacing={1.5} component="ul" sx={{ listStyle: "none", pl: 0, m: 0 }} aria-label="Capabilities">
                  {capabilities.map((item, i) => (
                    <Stack key={i} direction="row" alignItems="center" spacing={1.5} component="li">
                      <CheckCircle fontSize="small" color="primary" aria-hidden />
                      <Typography variant="body2" color="text.secondary">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
              <Box sx={{ order: { xs: 1, md: 2 } }} data-aos="fade-left">
                <Box sx={{ borderRadius: 2, overflow: "hidden" }}>
                  <Image
                    src="/section-about.jpg"
                    alt="Google Ads expertise and 90-day content"
                    width={800}
                    height={500}
                    style={{ width: "100%", height: "auto" }}
                  />
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* How I work / Process */}
        <Box
          component="section"
          id="process"
          aria-labelledby="process-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 }, bgcolor: "background.paper" }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Typography id="process-heading" variant="h5" component="h2" fontWeight={600} textAlign="center" gutterBottom data-aos="fade-up" sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
              How I work
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 4 }} data-aos="fade-up">
              A clear process from discovery to optimization.
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
                gap: { xs: 2, sm: 3 },
                mb: 4,
              }}
            >
              {processSteps.map((step, i) => (
                <Card
                  key={step.title}
                  elevation={0}
                  sx={{
                    height: "100%",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    "&:hover": { borderColor: "primary.main", boxShadow: 1 },
                  }}
                  data-aos="fade-up"
                  data-aos-delay={isSm ? i * 60 : 0}
                >
                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ color: "primary.main", mb: 1 }}>{step.icon}</Box>
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {step.body}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
            <Box data-aos="fade-up" sx={{ borderRadius: 2, overflow: "hidden" }}>
              <Image
                src="/section-process.jpg"
                alt="Process from discovery to optimization"
                width={800}
                height={400}
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* Why choose me */}
        <Box
          component="section"
          id="why"
          aria-labelledby="why-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 } }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
                gap: { xs: 3, md: 4 },
                alignItems: "center",
              }}
            >
              <Box data-aos="fade-up" sx={{ borderRadius: 2, overflow: "hidden", order: { xs: 1, md: 0 } }}>
                <Image
                  src="/section-why.jpg"
                  alt="Why work with a Google Ads specialist"
                  width={600}
                  height={400}
                  style={{ width: "100%", height: "auto" }}
                />
              </Box>
              <Box data-aos="fade-up" sx={{ order: { xs: 2, md: 0 } }}>
                <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                  <Groups color="primary" aria-hidden />
                  <Typography id="why-heading" variant="h5" component="h2" fontWeight={600} sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
                    Why work with me
                  </Typography>
                </Stack>
                <Stack spacing={1.5}>
                  {whyChoose.map((item, i) => (
                    <Stack key={i} direction="row" alignItems="center" spacing={1.5}>
                      <CheckCircle fontSize="small" color="primary" aria-hidden />
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* Services + section image */}
        <Box
          component="section"
          id="services"
          aria-labelledby="services-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 }, bgcolor: "background.paper" }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Box sx={{ mb: 4 }} data-aos="fade-up">
              <Image
                src="/section-services.jpg"
                alt="Google Ads services"
                width={800}
                height={300}
                style={{ width: "100%", height: "auto", borderRadius: 8 }}
              />
            </Box>
            <Typography id="services-heading" variant="h5" component="h2" fontWeight={600} gutterBottom data-aos="fade-up" sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
              Services
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
                gap: { xs: 2, sm: 3 },
                mt: 2,
              }}
            >
              {services.map((s, i) => (
                <Card
                  key={s.title}
                  elevation={0}
                  sx={{
                    height: "100%",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    "&:hover": { borderColor: "primary.main", boxShadow: 1 },
                  }}
                  data-aos="fade-up"
                  data-aos-delay={isSm ? i * 80 : 0}
                >
                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ mb: 1.5 }} aria-hidden>
                      {s.icon}
                    </Box>
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      {s.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {s.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* Results / Outcomes */}
        <Box
          component="section"
          id="results"
          aria-labelledby="results-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 } }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Typography id="results-heading" variant="h5" component="h2" fontWeight={600} textAlign="center" gutterBottom data-aos="fade-up" sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
              What you can expect
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: { xs: 3, md: 4 },
                alignItems: "center",
                mt: 2,
              }}
            >
              <Box data-aos="fade-up" sx={{ borderRadius: 2, overflow: "hidden" }}>
                <Image
                  src="/section-results.jpg"
                  alt="Results and outcomes you can expect"
                  width={800}
                  height={500}
                  style={{ width: "100%", height: "auto" }}
                />
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                  gap: 2,
                }}
                data-aos="fade-up"
              >
                {outcomes.map((o, i) => (
                  <Card
                    key={i}
                    elevation={0}
                    sx={{
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 2,
                      transition: "border-color 0.2s, box-shadow 0.2s",
                      "&:hover": { borderColor: "primary.main", boxShadow: 1 },
                    }}
                  >
                    <CardContent sx={{ textAlign: "center", py: { xs: 2, sm: 3 }, px: 2 }}>
                      <Speed color="primary" sx={{ fontSize: { xs: 32, sm: 40 }, mb: 1 }} />
                      <Typography variant="h6" fontWeight={600} sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}>
                        {o.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {o.label}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* Testimonials placeholder */}
        <Box
          component="section"
          id="testimonials"
          aria-labelledby="testimonials-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 }, bgcolor: "background.paper" }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Typography id="testimonials-heading" variant="h5" component="h2" fontWeight={600} textAlign="center" gutterBottom data-aos="fade-up" sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
              What clients say
            </Typography>
            <Box data-aos="fade-up" sx={{ borderRadius: 2, overflow: "hidden", maxWidth: 900, mx: "auto", mt: 3 }}>
              <Image
                src="/section-testimonials.jpg"
                alt="What clients say"
                width={900}
                height={400}
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* FAQ */}
        <Box
          component="section"
          id="faq"
          aria-labelledby="faq-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 } }}
        >
          <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={3}>
              <QuestionAnswer color="primary" aria-hidden />
              <Typography id="faq-heading" variant="h5" component="h2" fontWeight={600} data-aos="fade-up" sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
                Frequently asked questions
              </Typography>
            </Stack>
            <Box data-aos="fade-up">
              {faqItems.map((item, i) => (
                <Accordion
                  key={i}
                  elevation={0}
                  sx={{
                    border: 1,
                    borderColor: "divider",
                    "&:before": { display: "none" },
                    "&:not(:last-child)": { mb: 1 },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMore />} aria-controls={`faq-answer-${i}`} id={`faq-question-${i}`} sx={{ minHeight: 56, py: 0, "&.Mui-expanded": { minHeight: 56 } }}>
                    <Typography component="span" fontWeight={500} sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails id={`faq-answer-${i}`} sx={{ pt: 0 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: "0.875rem", sm: "0.875rem" } }}>
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Container>
        </Box>

        <Divider aria-hidden />

        {/* CTA */}
        <Box
          component="section"
          id="audit"
          aria-labelledby="audit-heading"
          sx={{ py: { xs: 5, sm: 6, md: 8 } }}
          data-aos="fade-up"
        >
          <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
            <Box textAlign="center">
              <Analytics sx={{ fontSize: { xs: 40, sm: 48 }, color: "primary.main", mb: 2 }} aria-hidden />
              <Typography id="audit-heading" variant="h5" component="h2" fontWeight={600} gutterBottom sx={{ fontSize: { xs: "1.2rem", sm: "1.35rem" } }}>
                Start with a free audit
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: { xs: "0.95rem", sm: "1rem" } }}>
                Share your Google Ads account (or goals), and I’ll send you a concise audit with what’s working and what to fix first.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent="center"
                flexWrap="wrap"
                useFlexGap
              >
                <Button
                  component="a"
                  href="mailto:contact@zeeshad.com?subject=Free%20Google%20Ads%20Audit%20Request"
                  variant="contained"
                  size="large"
                  startIcon={<Email />}
                  sx={{ px: 3, py: 1.5, minHeight: 48 }}
                >
                  Request free audit
                </Button>
                <Button
                  component="a"
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrow />}
                  sx={{ px: 3, py: 1.5, minHeight: 48 }}
                >
                  Watch 90-day series on YouTube
                </Button>
                <Button
                  component="a"
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="large"
                  startIcon={<Box sx={{ display: "flex" }}>{LINKEDIN_ICON}</Box>}
                  sx={{ px: 3, py: 1.5, minHeight: 48 }}
                  aria-label="Connect on LinkedIn"
                >
                  Connect on LinkedIn
                </Button>
              </Stack>
            </Box>
          </Container>
        </Box>

        {/* Footer */}
        <Paper
          component="footer"
          role="contentinfo"
          elevation={0}
          square
          sx={{
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1fr 1fr 1fr" },
                gap: { xs: 4, sm: 3 },
                py: { xs: 4, sm: 5 },
                alignItems: { xs: "center", md: "flex-start" },
                textAlign: { xs: "center", md: "left" },
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: "1.1rem", sm: "1.25rem" } }}>
                  Ali Hamza
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 280, mx: { xs: "auto", md: 0 } }}>
                  Google Ads Specialist. Free audit, campaign setup, and ongoing management for businesses that want more leads and sales.
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary" gutterBottom sx={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: 1 }}>
                  Quick links
                </Typography>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  <Button component="a" href="#services" size="small" sx={{ justifyContent: { xs: "center", md: "flex-start" }, textTransform: "none", color: "text.secondary", fontSize: "0.875rem" }}>
                    Services
                  </Button>
                  <Button component="a" href="#process" size="small" sx={{ justifyContent: { xs: "center", md: "flex-start" }, textTransform: "none", color: "text.secondary", fontSize: "0.875rem" }}>
                    Process
                  </Button>
                  <Button component="a" href="#faq" size="small" sx={{ justifyContent: { xs: "center", md: "flex-start" }, textTransform: "none", color: "text.secondary", fontSize: "0.875rem" }}>
                    FAQ
                  </Button>
                  <Button component="a" href="#audit" size="small" sx={{ justifyContent: { xs: "center", md: "flex-start" }, textTransform: "none", color: "text.secondary", fontSize: "0.875rem" }}>
                    Free audit
                  </Button>
                </Stack>
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary" gutterBottom sx={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: 1 }}>
                  Services
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Free audit<br />
                  Campaign setup<br />
                  Ongoing management<br />
                  Consultation & training
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary" gutterBottom sx={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: 1 }}>
                  Connect
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }} justifyContent={{ xs: "center", md: "flex-start" }}>
                  <Button
                    component="a"
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    sx={{ minWidth: 44, minHeight: 44, p: 1 }}
                    aria-label="LinkedIn"
                  >
                    {LINKEDIN_ICON}
                  </Button>
                  <Button
                    component="a"
                    href="mailto:contact@zeeshad.com"
                    variant="outlined"
                    size="small"
                    startIcon={<Email />}
                    sx={{ textTransform: "none", minHeight: 44 }}
                  >
                    Email
                  </Button>
                </Stack>
              </Box>
            </Box>
            <Divider sx={{ borderColor: "divider" }} />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
              sx={{ py: 2 }}
            >
              <Typography variant="caption" color="text.secondary">
                © {new Date().getFullYear()} Ali Hamza. All rights reserved.
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Free audit • Campaign setup • Management • Consultation
              </Typography>
            </Stack>
          </Container>
        </Paper>
      </Box>
    </Box>
  );
}
