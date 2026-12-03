"use client";
import { getBusinessById, safeRead } from "@/app/services/GlobalApi";
import { signIn, useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import BusinessInfo from "@/components/BusinessInfo";
import SuggestedBusinessList from "@/components/SuggestedBusinessList";
import BusinessDescription from "@/components/BusinessDescription";

const BusinessDetail = ({ params }) => {
  const { data, status } = useSession();
  const [business, setBusiness] = useState(null);

  useEffect(() => {
    if (params) {
      const GetBusinessById = () => {
        safeRead(getBusinessById(params.businessId)).then((resp) => {
          setBusiness(resp.businessList ?? null);
        });
      };
      GetBusinessById();
    }
  }, [params]);

  useEffect(() => {
    if (status == "unauthenticated") {
      signIn("descope");
    }
  }, [status]);

  return (
    status == "authenticated" &&
    business && (
      <div className="py-8 md:py-20 px-10 md:px-36">
        <BusinessInfo business={business} />

        <div className="grid grid-cols-3 mt-16">
          <div className="col-span-3 md:col-span-2 order-last md:order-first">
            <BusinessDescription business={business} />
          </div>
          <div className="">
            <SuggestedBusinessList business={business} />
          </div>
        </div>
      </div>
    )
  );
};

export default BusinessDetail;
