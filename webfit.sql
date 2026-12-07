SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE DATABASE IF NOT EXISTS `webfit` 
DEFAULT CHARACTER SET utf8 
COLLATE utf8_hungarian_ci;

USE `webfit`;

CREATE TABLE `vendegek` (
  `felhasznalo_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `felhasznalonev` varchar(30) NOT NULL,
  `vezeteknev` varchar(30) NOT NULL,
  `keresztnev` varchar(30) NOT NULL,
  `email` varchar(60) NOT NULL UNIQUE,
  `jelszo` varchar(255) NOT NULL,
  `jogkor` varchar(20) NOT NULL,
  `cim_szekhely` varchar(200) NOT NULL,
  `adoszam_azonosito` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

CREATE TABLE `edzestervek` (
  `edzesterv_tipusa` varchar(20) NOT NULL PRIMARY KEY,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

CREATE TABLE `etrend` (
  `etrend_tipusa` varchar(20) NOT NULL PRIMARY KEY,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

CREATE TABLE `velemenyek` (
  `velemeny_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `felhasznalo_id` int(20) DEFAULT NULL,
  `szerzo_nev` varchar(30) NOT NULL,
  `velemeny` text NOT NULL,
  `velemeny_ideje` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

CREATE TABLE `csomagok_kapcs` (
  `csomag_tipusa` varchar(20) NOT NULL PRIMARY KEY,
  `edzesterv_tipusa` varchar(20) NOT NULL UNIQUE,
  `etrend_tipusa` varchar(20) NOT NULL UNIQUE,

  CONSTRAINT `fk_csomagok_kapcs_edzestervek`
  FOREIGN KEY (`edzesterv_tipusa`)
  REFERENCES `edzestervek`(`edzesterv_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE,
  
  CONSTRAINT `fk_csomagok_kapcs_etrend`
  FOREIGN KEY (`etrend_tipusa`)
  REFERENCES `etrend`(`etrend_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

CREATE TABLE `rendeles` (
  `rendeles_id` int(20) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `nem` tinyint(1) DEFAULT NULL,
  `cel` tinyint(1) DEFAULT NULL,
  `csomag_tipusa` varchar(20) NOT NULL,
  `rendeles_ideje` timestamp NOT NULL DEFAULT current_timestamp(),
  `felhasznalo_id` int(20) DEFAULT NULL,

  CONSTRAINT `fk_rendeles_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE,

  CONSTRAINT `fk_rendeles_csomagok_kapcs`
  FOREIGN KEY (`csomag_tipusa`)
  REFERENCES `csomagok_kapcs`(`csomag_tipusa`)
  ON DELETE RESTRICT 
  ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

ALTER TABLE `velemenyek`
  ADD CONSTRAINT `fk_velemenyek_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE SET NULL
  ON UPDATE CASCADE;

COMMIT;