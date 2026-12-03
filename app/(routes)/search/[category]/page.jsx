"use client";
import BusinessList from "@/components/BusinessList";
import { getBusinessByCategory, safeRead } from "@/app/services/GlobalApi";
import React, { useEffect, useState } from "react";

const BusinessByCategory = ({ params }) => {
  const [businessList, setBusinessList] = useState([]);
  // Category names with spaces arrive URL-encoded ("House%20Cleaning").
  const category = decodeURIComponent(params?.category ?? "");

  useEffect(() => {
    if (params) {
      const getBusinessList = () => {
        safeRead(getBusinessByCategory(category)).then((resp) => {
          setBusinessList(resp.businessLists ?? []);
        });
      };
      getBusinessList();
    }
  }, [params, category]);

  return (
    <div>
      <BusinessList title={category} businessList={businessList} />
    </div>
  );
};

export default BusinessByCategory;
