-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2026. Nov 20. 11:34
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Adatbázis: `webfit`
--
CREATE DATABASE IF NOT EXISTS `webfit` 
DEFAULT CHARACTER SET utf8 
COLLATE utf8_hungarian_ci;

USE `webfit`;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `vendegek`
--
-- Létrehozva: 2026. Nov 13. 12:34
--

CREATE TABLE `vendegek` (
  `felhasznalo_id` int(20) NOT NULL,
  `felhasznalonev` varchar(30) NOT NULL,
  `vezeteknev` varchar(30) NOT NULL,
  `keresztnev` varchar(30) NOT NULL,
  `email` varchar(60) NOT NULL,
  `jelszo` varchar(255) NOT NULL,
  `jogkor` varchar(20) NOT NULL,
  `cim_szekhely` varchar(200) NOT NULL,
  `adoszam_azonosito` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `edzestervek`
--
-- Létrehozva: 2026. Nov 23. 12:40
--

CREATE TABLE `edzestervek` (
  `edzesterv_tipusa` varchar(20) NOT NULL,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `etrend`
--
-- Létrehozva: 2026. Nov 23. 12:47
--

CREATE TABLE `etrend` (
  `etrend_tipusa` varchar(20) NOT NULL,
  `hetfo` text DEFAULT NULL,
  `kedd` text DEFAULT NULL,
  `szerda` text DEFAULT NULL,
  `csutortok` text DEFAULT NULL,
  `pentek` text DEFAULT NULL,
  `szombat` text DEFAULT NULL,
  `vasarnap` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `rendeles`
--
-- Létrehozva: 2026. Nov 23. 13:00
--

CREATE TABLE `rendeles` (
  `rendeles_id` int(20) NOT NULL,
  `nem` tinyint(1) DEFAULT NULL,
  `cel` tinyint(1) DEFAULT NULL,
  `csomag_tipusa` varchar(20) NOT NULL,
  `rendeles_ideje` timestamp NOT NULL DEFAULT current_timestamp(),
  `felhasznalo_id` int(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `csomagok_kapcs`
--
-- Létrehozva: 2026. Nov 23. 13:03
--

CREATE TABLE `csomagok_kapcs` (
  `csomag_tipusa` varchar(20) NOT NULL,
  `edzesterv_tipusa` varchar(20) NOT NULL,
  `etrend_tipusa` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `velemenyek`
--
-- Létrehozva: 2026. Nov 23. 13:08
--

CREATE TABLE `velemenyek` (
  `velemeny_id` int(20) NOT NULL,
  `felhasznalo_id` int(20) DEFAULT NULL,
  `szerzo_nev` varchar(30) NOT NULL,
  `velemeny` text NOT NULL,
  `velemeny_ideje` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `vendegek`
--
ALTER TABLE `vendegek`
  ADD PRIMARY KEY (`felhasznalo_id`);

--
-- A tábla indexei `edzestervek`
--
ALTER TABLE `edzestervek`
  ADD PRIMARY KEY (`edzesterv_tipusa`);

--
-- A tábla indexei `etrend`
--
ALTER TABLE `etrend`
  ADD PRIMARY KEY (`etrend_tipusa`);

--
-- A tábla indexei `rendeles`
--
ALTER TABLE `rendeles`
  ADD PRIMARY KEY (`rendeles_id`);

--
-- A tábla indexei `velemenyek`
--
ALTER TABLE `csomagok_kapcs`
  ADD PRIMARY KEY (`csomag_tipusa`);

--
-- A tábla indexei `velemenyek`
--
ALTER TABLE `velemenyek`
  ADD PRIMARY KEY (`velemeny_id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `vendegek`
--
ALTER TABLE `vendegek`
  MODIFY `felhasznalo_id` int(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT a táblához `rendeles`
--
ALTER TABLE `rendeles`
  MODIFY `rendeles_id` int(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT a táblához `velemenyek`
--
ALTER TABLE `velemenyek`
  MODIFY `velemeny_id` int(20) NOT NULL AUTO_INCREMENT;

-- ------

-- Létrehozva: 2026. Nov 26. 9:03

--
-- TÁBLA KAPCSOLATOK
--

--
-- TÁBLA KAPCSOLATAI `vendegek`:
--

ALTER TABLE `vendegek`
  ADD UNIQUE (`email`);

--
-- TÁBLA KAPCSOLATAI `edzestervek`:
--

--
-- TÁBLA KAPCSOLATAI `rendeles`:
--

ALTER TABLE `rendeles`
  ADD CONSTRAINT `fk_rendeles_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;

ALTER TABLE `rendeles`
  ADD CONSTRAINT `fk_rendeles_csomagok_kapcs`
  FOREIGN KEY (`csomag_tipusa`)
  REFERENCES `csomagok_kapcs`(`csomag_tipusa`)
  ON DELETE RESTRICT 
  ON UPDATE CASCADE;

--
-- TÁBLA KAPCSOLATAI `etrend`:
--

--
-- TÁBLA KAPCSOLATAI `csomagok_kapcs`:
--

ALTER TABLE `csomagok_kapcs`
  ADD UNIQUE (`edzesterv_tipusa`);

ALTER TABLE `csomagok_kapcs`
  ADD UNIQUE (`etrend_tipusa`);

ALTER TABLE `csomagok_kapcs`
  ADD CONSTRAINT `fk_csomagok_kapcs_edzestervek`
  FOREIGN KEY (`edzesterv_tipusa`)
  REFERENCES `edzestervek`(`edzesterv_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;

ALTER TABLE `csomagok_kapcs`
  ADD CONSTRAINT `fk_csomagok_kapcs_etrend`
  FOREIGN KEY (`etrend_tipusa`)
  REFERENCES `etrend`(`etrend_tipusa`)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;

--
-- TÁBLA KAPCSOLATAI `velemenyek`:
--

ALTER TABLE `velemenyek`
  ADD CONSTRAINT `fk_velemenyek_vendegek`
  FOREIGN KEY (`felhasznalo_id`)
  REFERENCES `vendegek`(`felhasznalo_id`)
  ON DELETE SET NULL
  ON UPDATE CASCADE;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
