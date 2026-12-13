'use client'

import { Container, Navbar, Nav, Offcanvas, ButtonGroup, ToggleButton } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import SearchBar from './search';
import config, { features } from '@/lib/content';

export default function Topbar() {
    const router = useRouter();
    const [show, setShow] = useState(false);
    const [visible, setVisible] = useState(false);
    const pageYOffsetTrigger = 150;
    const name = config.name || "";
    const [isLightMode, setIsLightMode] = useState(false);
    const [theme, setTheme] = useState('auto');

    function toggleMode(isDarkMode) {
        if (isDarkMode) {
            setIsLightMode(false);
            document.documentElement.setAttribute('data-bs-theme', 'dark');
        } else {
            setIsLightMode(true);
            document.documentElement.setAttribute('data-bs-theme', 'light');
        }
    }

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'auto';
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved theme lives in localStorage, only available after hydration
        setTheme(savedTheme);
        if (!localStorage.getItem('theme')) {
            localStorage.setItem('theme', 'auto');
        }

        if (savedTheme === 'dark') {
            toggleMode(true);
        } else if (savedTheme === 'light') {
            toggleMode(false);
        } else {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            toggleMode(mediaQuery.matches);
            const handleChange = (e) => toggleMode(e.matches);
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        }
    }, []);

    useEffect(() => {
        function toggleVisibility() {
            setVisible(window.pageYOffset > pageYOffsetTrigger);
        }

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    function getClassName(isScrolled) {
        if (isLightMode) {
            return isScrolled ? "topbar shadow-sm bg-dark" : "topbar bg-white";
        }
        return isScrolled ? "topbar shadow-sm bg-dark-grey" : "topbar bg-dark";
    }

    function getVariant(isScrolled) {
        if (isLightMode) {
            return isScrolled ? "dark" : "light";
        }
        return "dark";
    }

    const modes = [
        { name: 'Light', value: 'light' },
        { name: 'Dark', value: 'dark' },
        { name: 'Auto', value: 'auto' },
    ];

    const isActive = (path) => {
        const current = (router.pathname || '/').replace(/\/$/, '') || '/';
        const target = path.replace(/\/$/, '') || '/';
        if (target === '/') return current === '/';
        return current === target || current.startsWith(`${target}/`);
    };

    const navItems = [
        { href: '/', label: 'Home', enabled: true },
        { href: '/alignment', label: 'Alignment', enabled: features.alignment },
        { href: '/robotics', label: 'Robotics', enabled: features.robotics },
        { href: '/projects', label: 'Projects', enabled: features.projects },
        { href: '/publications', label: 'Publications', enabled: features.publications },
        { href: '/contact', label: 'Contact', enabled: features.contact },
    ].filter((item) => item.enabled);

    return (
        <>
            <Navbar
                className={getClassName(visible)}
                variant={getVariant(visible)}
                expand="lg"
                sticky="top"
                style={{
                    transition: "all 0.5s ease",
                }}
            >
                <Container fluid>
                    <Navbar.Brand href="/" as={Link}>
                        <h1>
                            {config.initials || name.split(/\s+/).filter(Boolean).map((word) => word[0].toUpperCase()).join("")}
                        </h1>
                    </Navbar.Brand>
                    <div className="d-none d-lg-flex flex-grow-1 justify-content-center">
                        {features.publications && <SearchBar />}
                    </div>
                    <Navbar.Toggle
                        aria-controls="offcanvasNavbar-expand-lg"
                        onClick={() => setShow(true)}
                    />
                    <Navbar.Offcanvas
                        id="offcanvasNavbar-expand-lg"
                        aria-labelledby="offcanvasNavbarLabel-expand-lg"
                        show={show}
                        onHide={() => setShow(false)}
                        placement="end"
                    >
                        <Offcanvas.Header closeButton>
                            <Offcanvas.Title id="offcanvasNavbarLabel-expand-lg">
                                {name}
                            </Offcanvas.Title>
                        </Offcanvas.Header>
                        <Offcanvas.Body>
                            {features.publications && (
                                <div className="d-lg-none mb-3">
                                    <SearchBar />
                                </div>
                            )}
                            <Nav className="justify-content-end flex-grow-1 pe-3">
                                {navItems.map((item) => (
                                    <Nav.Link
                                        key={item.href}
                                        href={item.href}
                                        as={Link}
                                        active={isActive(item.href)}
                                        className={`main-text-regular ${isActive(item.href) ? 'fw-semibold' : ''}`}
                                        onClick={() => setShow(false)}
                                    >
                                        {item.label}
                                    </Nav.Link>
                                ))}
                            </Nav>
                            <ButtonGroup>
                                {modes.map((radio, idx) => (
                                    <ToggleButton
                                        key={idx}
                                        id={`radio-${idx}`}
                                        type="radio"
                                        variant={isLightMode ?
                                            (visible ? "outline-light" : "outline-dark") :
                                            "outline-light"
                                        }
                                        name="radio"
                                        value={radio.value}
                                        checked={theme === radio.value}
                                        onChange={(e) => {
                                            const val = e.currentTarget.value;
                                            localStorage.setItem('theme', val);
                                            setTheme(val);
                                            if (val === 'auto') {
                                                toggleMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
                                            } else {
                                                toggleMode(val === 'dark');
                                            }
                                        }}
                                    >
                                        {radio.name}
                                    </ToggleButton>
                                ))}
                            </ButtonGroup>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>
        </>
    );
}
