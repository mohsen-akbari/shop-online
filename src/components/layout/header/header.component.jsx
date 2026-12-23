"use client";

import { useContext, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import clsx from "clsx";

import logo from "@/../public/images/logo/lavinlogo.png";
import SignOutButtonComponent from "@/features/auth/components/sign-out-button/sign-out-button.component";
import { CartContext } from "@/features/cart/context/CartContext";

import LineMdClose from "@/icons/LineMdClose";
import MingcuteExitLine from "@/icons/MingcuteExitLine";
import MingcuteHome3Line from "@/icons/MingcuteHome3Line";
import MingcuteListCheck2Line from "@/icons/MingcuteListCheck2Line";
import MingcuteShoppingCart2Line from "@/icons/MingcuteShoppingCart2Line";
import MingcuteUser2Line from "@/icons/MingcuteUser3Line";
import RadixIconsHamburgerMenu from "@/icons/RadixIconsHamburgerMenu";

import { fetchWithToast } from "@/utils/fetch-utils";

import { ButtonLinkComponent } from "../../ui/button/button.component";
import { ButtonComponent } from "../../ui/button/button.component";

import styles from "./header.module.css";

export default function HeaderComponent() {
  const { cart } = useContext(CartContext);

  const pathname = usePathname();
  const id = pathname.split("/")[2];

  const router = useRouter();

  const [deleteModal, setDeleteModal] = useState({
    open: false,
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openSingOutModal = () => {
    setDeleteModal({
      open: true,
    });
  };

  const closeSingOutModal = () => {
    setDeleteModal({
      open: false,
    });
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const signOutClickHandler = async () => {
    const result = await fetchWithToast(
      "/api/auth/sign-out",
      {
        method: "POST",
      },
      "خروج با موفقیت انجام شد.",
    );

    if (result.error) {
      return;
    }

    closeSingOutModal();

    router.replace("/auth/sign-in");
    router.refresh();
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles["header-container"]}>
          <nav>
            <ButtonComponent
              variant="default"
              className={styles["hamburger-btn"]}
              onClick={toggleMenu}
            >
              <RadixIconsHamburgerMenu width="1.5rem" height="1.5rem" />
            </ButtonComponent>
            <div className={styles.img}>
              <Image src={logo} alt="logo" width={60} height={60} />
            </div>
            <ul>
              <li>
                <Link
                  href="/"
                  className={clsx(pathname === "/" && styles.active)}
                >
                  <MingcuteHome3Line height="1.5rem" width="1.5rem" />
                  خانه
                </Link>
              </li>
              <li>
                <Link
                  href="/products?sort=بهترین"
                  className={clsx(
                    (pathname === "/products" ||
                      pathname === `/products/${id}`) &&
                      styles.active,
                  )}
                >
                  <MingcuteListCheck2Line height="1.5rem" width="1.5rem" />
                  محصولات
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className={clsx(
                    pathname === "/dashboard/profile" && styles.active,
                  )}
                >
                  <MingcuteUser2Line height="1.4rem" width="1.4rem" />
                  پروفایل
                </Link>
              </li>
            </ul>
          </nav>
          <div className={styles["button-container"]}>
            <ButtonLinkComponent variant="primary" href="/cart">
              <MingcuteShoppingCart2Line />
              <span> سبد خرید</span>
              {cart?.length > 0 && (
                <div className={styles.counter}>{cart.length}</div>
              )}
            </ButtonLinkComponent>
            <SignOutButtonComponent openSingOutModal={openSingOutModal} />
          </div>
        </div>
      </header>
      {deleteModal.open && (
        <div className={styles.modalOverlay} onClick={closeSingOutModal}>
          <div
            className={styles.deleteModal}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalIcon}>
              <MingcuteExitLine width="1.5rem" height="1.5rem" />
            </div>

            <h3>خروج از حساب کاربری</h3>

            <p>آیا مطمئن هستید که می‌خواهید را از حساب کاربری خارج شوید ؟</p>

            <div className={styles.modalActions}>
              <ButtonComponent
                shape=""
                className={styles.cancelButton}
                onClick={closeSingOutModal}
              >
                خیر
              </ButtonComponent>

              <ButtonComponent
                shape=""
                className={styles.confirmButton}
                onClick={signOutClickHandler}
              >
                بله، خارج می شوم
              </ButtonComponent>
            </div>
          </div>
        </div>
      )}
      <div
        className={clsx(styles.menuOverlay, {
          [styles.overlayOpen]: isMenuOpen,
        })}
        onClick={closeMenu}
      />

      <aside
        className={clsx(styles.mobileDrawer, {
          [styles.drawerOpen]: isMenuOpen,
        })}
        inert={!isMenuOpen}
      >
        <div className={styles.drawerHeader}>
          <Image src={logo} alt="logo" width={50} height={50} />
          <ButtonComponent className={styles.btnClose} onClick={closeMenu}>
            <LineMdClose />
          </ButtonComponent>
        </div>
        <div className={styles.drawerLinks}>
          <ul>
            <li>
              <Link
                href="/"
                className={clsx(pathname === "/" && styles.active)}
                onClick={closeMenu}
              >
                <MingcuteHome3Line height="1.5rem" width="1.5rem" />
                خانه
              </Link>
            </li>
            <li>
              <Link
                href="/products?sort=بهترین"
                className={clsx(
                  (pathname === "/products" ||
                    pathname === `/products/${id}`) &&
                    styles.active,
                )}
                onClick={closeMenu}
              >
                <MingcuteListCheck2Line height="1.5rem" width="1.5rem" />
                محصولات
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className={clsx(
                  pathname === "/dashboard/profile" && styles.active,
                )}
                onClick={closeMenu}
              >
                <MingcuteUser2Line height="1.4rem" width="1.4rem" />
                پروفایل
              </Link>
            </li>
          </ul>
          <SignOutButtonComponent openSingOutModal={openSingOutModal} />
        </div>
        {/* لینک‌های سایدبار */}
      </aside>
    </>
  );
}
