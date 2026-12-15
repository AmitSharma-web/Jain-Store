import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "../lib/api";

export const FALLBACK_SETTINGS = {
  storeName: "Meri Bulbul",
  tagline: "The Fabric House",
  whatsapp: "918091055732",
  phone: "+91 89494949494",
  email: "hello@meribulbul.com",
  address: "Chandigarh Sector 22 Jain Store ",
  hours: "Mon – Sat · 11:00 am – 9:00 pm",
  instagram: "https://instagram.com/ig_annshu",
  facebook: "",
  mapUrl: "https://maps.app.goo.gl/6LUiJm8QwTE4wnDSA",
  announcement:
    "Complimentary stitching consultation on orders above Rs 15,000",
  established: "2016",
};

const SettingsContext = createContext({
  settings: FALLBACK_SETTINGS,
  loading: true,
  refresh: () => {},
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api("/settings");
      setSettings({ ...FALLBACK_SETTINGS, ...(data.settings || {}) });
    } catch {
      /* keep the fallback so the site stays usable */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SettingsContext.Provider
      value={{ settings, loading, refresh, setSettings }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
