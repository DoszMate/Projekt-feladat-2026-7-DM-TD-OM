DROP DATABASE IF EXISTS `WebFit`;

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE DATABASE IF NOT EXISTS `WebFit` 
DEFAULT CHARACTER SET utf8mb4 
COLLATE utf8mb4_hungarian_ci;

USE `WebFit`;

CREATE TABLE `vendegek` (
  `felhasznalo_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `felhasznalonev` varchar(30) NOT NULL,
  `vezeteknev` varchar(30) NOT NULL,
  `keresztnev` varchar(30) NOT NULL,
  `email` varchar(60) NOT NULL UNIQUE,
  `jelszo` varchar(255) NOT NULL,
  `jogkor` varchar(20) NOT NULL,
  `ir_szam` varchar(10) NOT NULL,
  `telepules` varchar(30) NOT NULL,
  `utca_hazszam` varchar(50) NOT NULL, 
  `adoszam` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE `edzestervek` (
  `edzesterv_tipusa` varchar(35) NOT NULL PRIMARY KEY,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL,
  `edzes_terv_leiras` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE `etrendek` (
  `etrend_tipusa` varchar(35) NOT NULL PRIMARY KEY,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL,
  `etrend_leiras` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE `velemenyek` (
  `velemeny_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `felhasznalo_id` int(20) DEFAULT NULL,
  `szerzo_nev` varchar(30) NOT NULL,
  `velemeny` text NOT NULL,
  `velemeny_ideje` timestamp NOT NULL DEFAULT current_timestamp(),

  CONSTRAINT `fk_velemenyek_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE `csomagok_kapcs` (
  `csomag_tipusa` varchar(35) NOT NULL PRIMARY KEY,
  `edzesterv_tipusa` varchar(35) NOT NULL UNIQUE,
  `etrend_tipusa` varchar(35) NOT NULL UNIQUE,
  `aktualis_ar` int(10) NOT NULL,

  CONSTRAINT `fk_csomagok_kapcs_edzestervek`
  FOREIGN KEY (`edzesterv_tipusa`)
  REFERENCES `edzestervek`(`edzesterv_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE,
  
  CONSTRAINT `fk_csomagok_kapcs_etrend`
  FOREIGN KEY (`etrend_tipusa`)
  REFERENCES `etrendek`(`etrend_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE `rendelesek` (
  `rendeles_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `nem` varchar(15) NOT NULL,
  `cel` varchar(15) NOT NULL,
  `csomag_tipusa` varchar(35) NOT NULL,
  `csomag_leirasa` varchar(255) NOT NULL,
  `fizetett_ar` int(10) NOT NULL,
  `afa_kulcs` varchar(10) NOT NULL,
  `fizetes_statusz` varchar(20) NOT NULL DEFAULT 'fuggoben',
  `szamla_statusz` varchar(20) NOT NULL DEFAULT 'nem_keszult',
  `szamla_sorszam` varchar(50) DEFAULT NULL UNIQUE,
  `rendeles_ideje` timestamp NOT NULL DEFAULT current_timestamp(),
  `felhasznalo_id` int(20) NOT NULL,

  CONSTRAINT `fk_rendeles_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE RESTRICT,

  CONSTRAINT `fk_rendeles_csomagok_kapcs`
  FOREIGN KEY (`csomag_tipusa`)
  REFERENCES `csomagok_kapcs`(`csomag_tipusa`)
  ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

COMMIT;

