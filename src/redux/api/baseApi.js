import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "https://backend.xmoveit.com/",
  // baseUrl: 'http://10.10.28.71:5050/',
  // baseUrl : 'http://143.198.238.107:5050/',
  prepareHeaders: (headers) => {
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    } catch {
      localStorage.removeItem("token");
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQuery,
  // Every cache tag used by providesTags / invalidatesTags in the feature APIs
  tagTypes: [
    "admin", "auction", "bankTransfer", "category", "consentEvidence", "fileClaim",
    "getAdmin", "legalDoc", "notification", "partner", "partnerApproved",
    "partnerContract", "partnerRatings", "privacy", "reply", "terms",
    "traceability", "userManagement", "variables",
  ],
  endpoints: () => ({}),
});
// Active backend URL
// const BACKEND_URL = "http://10.10.28.71:5050";
const BACKEND_URL = "https://backend.xmoveit.com";

export const imageUrl = BACKEND_URL;

// Helper to reliably construct full image URLs without duplicate slashes
export const getFullImageUrl = (path) => {
  if (!path || typeof path !== "string" || path.trim() === "" || path === "null" || path === "undefined") return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path.replace(/([^:])\/\/+/g, "$1/");
  }
  const cleanBase = (imageUrl || "").replace(/\/+$/, "");
  const cleanPath = "/" + path.replace(/^(\/)?uploads[\\/]/, "").replace(/^\/+/, "");
  return `${cleanBase}${cleanPath}`;
};

// Default picture for people without a profile photo (file lives in /public)
export const DEFAULT_AVATAR = "/placeholder-avatar.svg";

// Profile photo URL, or the default avatar when the person has none
// (an empty src renders as a broken image).
export const getAvatarUrl = (path) => getFullImageUrl(path) || DEFAULT_AVATAR;

// <img onError={avatarFallback}> swaps a broken avatar URL (e.g. deleted file) for the default once
export const avatarFallback = (e) => {
  if (!e.currentTarget.src.endsWith(DEFAULT_AVATAR)) e.currentTarget.src = DEFAULT_AVATAR;
};

// export const  placeImg = '../../../assets/images/avatar.png'
