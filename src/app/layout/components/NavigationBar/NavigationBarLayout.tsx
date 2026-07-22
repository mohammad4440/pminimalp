"use client";

import * as React from "react";
import NavigationBar, {
  NavigationBarSlotsAndSlotProps,
  useNavigationBarApi,
} from "@/UI/material/NavigationBar";
import { navigationBarItems } from "@/app/layout/api/navigationBarItems";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavigationBarHeaderContainer from "./HeaderContainer";
import NavigationBarHeaderSection from "./HeaderSection";
import { useDbApi } from "../../hooks/db/useDbApi";
import { Button } from "@mui/material";

const NavigationBarLayout = React.memo(
  ({ children }: { children: React.ReactNode }) => {
    const [itemsState, setItemsState] = React.useState(navigationBarItems);
    const dbApi = useDbApi();

    const navigationBarSlotProps: NavigationBarSlotsAndSlotProps["slotProps"] =
      {
        toggleDensityButton: {},
        treeItem: (item, status, contextValue) => {
          const navApiRef = useNavigationBarApi();
          const itemContainerProps = React.useMemo(
            () => contextValue.getItemContainerProps(),
            [],
          );

          React.useEffect(() => {
            navApiRef.current.setItem(item.id, (prev) => ({
              ...prev,
              component: status.isLink ? Link : "div",
            }));
          }, [status.isLink]);

          return {
            slotProps: {
              item: {
                onClick: (e) => {
                  itemContainerProps.onClick(e);

                  if (status.isLink && !item.children && !status.isExternal) {
                    navApiRef.current.setMenuOpen(false);

                    if (!status.isActive || !status.isSelected) {
                      dbApi.current.startRouteLoading();
                    }
                  }

                  if (status.isActive) {
                    dbApi.current.stopRouteLoading();
                  }
                },
              },
            },
          };
        },
      };

    return (
      <>
        <Button
          variant="filled"
          sx={{ position: "absolute", top: 0, left: 500, zIndex: 9999999999 }}
          onClick={() =>
            setItemsState((prev) =>
              prev?.[1] ? [navigationBarItems[0]] : navigationBarItems,
            )
          }
        >
          Change Items
        </Button>

        <NavigationBar
          activeColor="primaryMain"
          items={navigationBarItems}
          usePathname={usePathname}
          headerContainer={<NavigationBarHeaderContainer />}
          headerSection={<NavigationBarHeaderSection />}
          slotProps={navigationBarSlotProps}
          children={children}
          // orientation="horizontal"
          // hideSubHeader
        />
      </>
    );
  },
);

export default NavigationBarLayout;
