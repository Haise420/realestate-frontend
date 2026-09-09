import type { PropertyTypeCard } from "../types/property";
import apartmentBackground from "../assets/images/stanovi-background.png";
import apartmentIcon from "../assets/images/stanovi-icon.png";
import houseBackground from "../assets/images/kuce-background.png";
import houseIcon from "../assets/images/kuce-icon.png";
import sobeBackground from "../assets/images/sobe-background.png";
import sobeIcon from "../assets/images/stanovi-icon.png";
import dailyBackground from "../assets/images/stan-na-dan-background.png";
import dailyIcon from "../assets/images/stan-na-dan-icon.png";
import AgriculturalLandIcon from "../assets/icons/AgriculturalLandIcon";
import ConstructionLandIcon from "../assets/icons/ConstructionLandIcon";
import ProductionFacilityIcon from "../assets/icons/ProductionFacilityIcon";
import SportsFacilityIcon from "../assets/icons/SportsFacilityIcon";
import BusinessPremisesIcon from "../assets/icons/BusinessPremisesIcon";
import WeekendCabinIcon from "../assets/icons/WeekendCabinIcon";
import HospitalityFacilityIcon from "../assets/icons/HospitalityFacilityIcon";
import OtherPropertyTypeIcon from "../assets/icons/OtherPropertyTypeIcon";


export const PROPERTY_TYPES: PropertyTypeCard[] = [
  {
    value: "stanovi",
    label: "Stanovi",
    icon: apartmentIcon,
    image: apartmentBackground,
    description: "Stanovi za prodaju i izdavanje",
    variant: "large",
    size: "large",
  },
  {
    value: "kuce",
    label: "Kuće",
    icon: houseIcon,
    image: houseBackground,
    description: "Kuće za prodaju i izdavanje",
    variant: "large",
    size: "large",
  },
  {
    value: "sobe",
    label: "Sobe",
    icon: sobeIcon,
    image: sobeBackground,
    variant: "large",
    size: "medium",
  },
  {
    value: "stan_na_dan",
    label: "Stan na dan",
    icon: dailyIcon,
    image: dailyBackground,
    variant: "large",
    size: "medium",
  },
  {
    value: "poljoprivredna_zemljista",
    label: "Poljoprivredna zemljišta",
    icon: AgriculturalLandIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "gradjevinska_zemljista",
    label: "Gradjevinska zemljišta",
    icon: ConstructionLandIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "proizvodni_objekti",
    label: "Proizvodni objekti",
    icon: ProductionFacilityIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "sportski_objekti",
    label: "Sportski objekti",
    icon: SportsFacilityIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "poslovni_prostori",
    label: "Poslovni prostori",
    icon: BusinessPremisesIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "vikendice_i_brvnare",
    label: "Vikendice i brvnare",
    icon: WeekendCabinIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "ugostiteljski_objekti",
    label: "Ugostiteljski objekti",
    icon: HospitalityFacilityIcon,
    variant: "small",
    size: "small",
  },
  {
    value: "ostali_tipovi_prostora",
    label: "Ostali tipovi prostora",
    icon: OtherPropertyTypeIcon,
    variant: "small",
    size: "small",
  },
];