"use client";

import { alpha, Button, Stack, Typography } from "@mui/material";
import SectionHeader from "../sectionHeader/SectionHeader";
import { useEffect, useState } from "react";
import { Product } from "@/types/products";
import { getProductsByCatId } from "../adminPage/service/postProduct";
import { Categories } from "@/types/categories";
import VideoSwiperAI from "./VideosSwiperAi";
import Link from "next/link";

interface AISectionProps {
  categories: Categories;
}

const AISection: React.FC<AISectionProps> = ({ categories }) => {
  const [listOfVideo, setListOfVideo] = useState<Product[]>([]);
  const [subCategories, setSubCategories] = useState(
    categories.find((cat) => cat.categoryId === 5)?.subCatList || [],
  );

  const [selectedCategory, setSeletedCategory] = useState<number | null>(
    subCategories[0]?.subCatId || null,
  );

  useEffect(() => {
    if (subCategories.length > 0 && selectedCategory === null) {
      setSeletedCategory(subCategories[0].subCatId);
    }
  }, [subCategories, selectedCategory]);

  useEffect(() => {
    setSubCategories(
      categories.find((cat) => cat.categoryId === 2)?.subCatList || [],
    );
  }, [categories]);

  useEffect(() => {
    if (selectedCategory) {
      setListOfVideo([]);
      getProductsByCatId({ cat: selectedCategory })
        .then((res) => {
          setListOfVideo(res);
        })
        .catch((res) => console.log(res));
    }
  }, [selectedCategory]);

  if (!subCategories || subCategories.length === 0) {
    return <div>Loading tabs...</div>;
  }

  console.log(categories)

  return (
    <Stack width={"100%"} height={"auto"} mt={20} gap={1}>
      <Stack width={{ xs: "90%", md: "80%" }} mx="auto">
        <SectionHeader
          backIcon={{
            src: "/brain.png",
            alt: "graphic-design-icon",
            width: { xs: 80, sm: 90, md: 100, lg: 110 },
            height: { xs: 80, sm: 90, md: 100, lg: 110 },
            position: {
              xs: { top: -40, left: -12 },
              sm: { top: -40, left: -10 },
              md: { top: -45, left: -12 },
              lg: { top: -75, left: -18 },
            },
          }}
          frontIcon={{
            src: "/ai text.png",
            alt: "graphic-design-icon",
          }}
          title="هوش مصنوعی"
        />
      </Stack>

      <Stack
        justifyContent={"end"}
        alignItems={"center"}
        direction={"row"}
        width={{ xs: "95%", md: "85%" }}
        mx="auto"
      >
        <Link href={"/products?redirectFrom=AIPage"} passHref>
          <Button
            variant="text"
            sx={{
              gap: { xs: 0.5, sm: 0.8, md: 1, lg: 1.5, xl: 1.7 },
              "& p": {
                color: "#000",
                fontWeight: 500,
                fontSize: { xs: 12, sm: 16, md: 18, lg: 20, xl: 22 },
              },
              "& svg": {
                width: { xs: 24, sm: 30, md: 35, lg: 40, xl: 45 },
                height: { xs: 24, sm: 30, md: 35, lg: 40, xl: 45 },
              },
            }}
          >
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.6816 0C22.2806 -0.0278058 24.7067 1.17311 26.2979 3.21094L28.7539 6.47754C29.5356 7.45457 30.7086 8.04004 31.9648 8.04004H40.5352C50.8363 8.04008 55.8609 13.5401 55.833 24.8184V38.4141C55.8329 49.1897 49.1892 55.8339 38.3857 55.834H17.4199C6.67208 55.8339 0 49.1894 0 38.3857V17.4209C0 5.8634 5.13676 0 15.2705 0H19.6816Z"
                fill="#3AEDA2"
              />
              <path
                d="M27.5 16.9995C35.5081 16.9995 42 23.4914 42 31.4995C42 39.5076 35.5081 45.9995 27.5 45.9995C19.4919 45.9995 13 39.5076 13 31.4995C13 23.4914 19.4919 16.9995 27.5 16.9995ZM27.5 22.4858C26.4181 22.4859 25.5403 23.3629 25.54 24.4448V29.5396H20.4453C19.3634 29.5398 18.4864 30.4176 18.4863 31.4995C18.4865 32.5814 19.3635 33.4582 20.4453 33.4585H25.54V38.5532C25.54 39.6353 26.4179 40.5131 27.5 40.5132C28.5821 40.5131 29.459 39.6353 29.459 38.5532V33.4585H34.5537C35.6358 33.4585 36.5135 32.5816 36.5137 31.4995C36.5136 30.4174 35.6358 29.5396 34.5537 29.5396H29.459V24.4448C29.4587 23.363 28.5819 22.486 27.5 22.4858Z"
                fill="#F8F9FF"
              />
            </svg>
            <Typography>نمونه‌های بیشتر</Typography>
          </Button>
        </Link>
      </Stack>

      <Stack
        position="relative"
        sx={{
          width: "100%",
          height: "auto",
          pt: 1.5,
          pb: 2,
          background: `linear-gradient(to bottom, ${"#37E3C3"} 0%,  ${alpha(
            "#049070",
            1,
          )} 100%)`,
        }}
      >
        <VideoSwiperAI videoList={listOfVideo} />
      </Stack>
    </Stack>
  );
};

export default AISection;
