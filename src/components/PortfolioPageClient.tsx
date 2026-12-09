"use client";

import React, { useState } from "react";
import { AwardsAct } from "@/components/AwardsAct";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { ChapterRail } from "@/components/ChapterRail";
import { ClosingAct } from "@/components/ClosingAct";
import { HeroAct } from "@/components/HeroAct";
import { HostingStylesAct } from "@/components/HostingStylesAct";
import { IdentityAct } from "@/components/IdentityAct";
import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { PortfolioAct } from "@/components/PortfolioAct";
import { ShowreelAct } from "@/components/ShowreelAct";
import type { EventCategory } from "@/data/mc-profile";

export function PortfolioPageClient({
  showContact = false,
}: {
  showContact?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>("all");
  const [selectedClipFileId, setSelectedClipFileId] = useState<string | null>(
    null
  );
  const [isShowreelPlaying, setIsShowreelPlaying] = useState(false);
  const [isModalVideoActive, setIsModalVideoActive] = useState(false);

  const handleWatchClipFromAwards = (fileId: string) => {
    setSelectedClipFileId(fileId);
    setIsShowreelPlaying(true);
    const el = document.getElementById("showreel");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectShowreelClip = (fileId: string, shouldPlay = true) => {
    setSelectedClipFileId(fileId);
    setIsShowreelPlaying(shouldPlay);
  };

  return (
    <LanguageProvider>
      <div className="relative w-full min-h-screen overflow-x-hidden bg-white text-[#0A1D3B]">
        <Navbar showContact={showContact} />
        <ChapterRail />
        <main className="w-full">
          <HeroAct />
          <IdentityAct />
          <AwardsAct onWatchClip={handleWatchClipFromAwards} />
          <HostingStylesAct />
          <PortfolioAct
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onModalVideoChange={setIsModalVideoActive}
          />
          <ShowreelAct
            selectedFileId={selectedClipFileId}
            isPlaying={isShowreelPlaying}
            onSelectClip={handleSelectShowreelClip}
            onSetPlaying={setIsShowreelPlaying}
          />
          <ClosingAct showContact={showContact} />
        </main>
        <BackgroundMusic isVideoPlaying={isShowreelPlaying || isModalVideoActive} />
      </div>
    </LanguageProvider>
  );
}
