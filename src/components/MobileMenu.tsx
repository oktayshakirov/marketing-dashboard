import {
    Box,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerHeader,
    DrawerOverlay,
    Flex,
    Icon,
    SimpleGrid,
    Text,
    useDisclosure,
} from "@chakra-ui/react";
import React from "react";
import { IconType } from "react-icons";
import {
    MdAccountCircle,
    MdBarChart,
    MdCalendarMonth,
    MdCampaign,
    MdChat,
    MdDescription,
    MdFolder,
    MdHome,
    MdMoreHoriz,
    MdPeople,
    MdSettings,
    MdVideocam,
    MdViewKanban,
} from "react-icons/md";
import { NavLink, useLocation } from "react-router-dom";

type MenuLink = { to: string; label: string; icon: IconType };

const mainLinks: MenuLink[] = [
    { to: "/", label: "Overview", icon: MdHome },
    { to: "/analytics", label: "Analytics", icon: MdBarChart },
    { to: "/campaigns", label: "Campaigns", icon: MdCampaign },
    { to: "/chat", label: "Chat", icon: MdChat },
];

const moreLinks: MenuLink[] = [
    { to: "/summary", label: "Summary", icon: MdDescription },
    { to: "/users", label: "Users", icon: MdPeople },
    { to: "/calendar", label: "Calendar", icon: MdCalendarMonth },
    { to: "/videocall", label: "Videocall", icon: MdVideocam },
    { to: "/board", label: "Board", icon: MdViewKanban },
    { to: "/files", label: "Files", icon: MdFolder },
    { to: "/profile", label: "Profile", icon: MdAccountCircle },
    { to: "/settings", label: "Settings", icon: MdSettings },
];

const MenuItem: React.FC<{ icon: IconType; label: string; isActive: boolean }> = ({ icon, label, isActive }) => (
    <Flex direction="column" align="center" py="2" color={isActive ? "green.600" : "gray.600"}>
        <Icon as={icon} boxSize="6" />
        <Text fontSize="xs" fontWeight={isActive ? "bold" : "medium"}>
            {label}
        </Text>
    </Flex>
);

const MobileMenu: React.FC = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { pathname } = useLocation();

    const renderLink = ({ to, label, icon }: MenuLink) => (
        <NavLink key={to} to={to} onClick={onClose}>
            <MenuItem icon={icon} label={label} isActive={pathname === to} />
        </NavLink>
    );

    return (
        <Box display={{ md: "none" }}>
            <SimpleGrid
                as="nav"
                aria-label="Main menu"
                columns={5}
                position="fixed"
                bottom="0"
                left="0"
                right="0"
                zIndex="sticky"
                bg="white"
                borderTopWidth="1px"
                boxShadow="0 -2px 8px rgba(0, 0, 0, 0.06)"
            >
                {mainLinks.map(renderLink)}
                <button type="button" aria-haspopup="dialog" aria-expanded={isOpen} onClick={onOpen}>
                    <MenuItem
                        icon={MdMoreHoriz}
                        label="More"
                        isActive={moreLinks.some((link) => link.to === pathname)}
                    />
                </button>
            </SimpleGrid>

            <Drawer isOpen={isOpen} placement="bottom" onClose={onClose}>
                <DrawerOverlay />
                <DrawerContent borderTopRadius="xl">
                    <DrawerCloseButton />
                    <DrawerHeader>More</DrawerHeader>
                    <DrawerBody pb="8">
                        <SimpleGrid columns={4} spacingY="4">
                            {moreLinks.map(renderLink)}
                        </SimpleGrid>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Box>
    );
};

export default MobileMenu;
