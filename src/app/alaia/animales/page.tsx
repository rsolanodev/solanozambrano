"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { alaiaAnimals } from "@/lib/alaia-animals";
import { BackButton } from "@/components/BackButton";
import { Marker } from "@/components/Marker";
import { PageDoodles } from "@/components/PageDoodles";
import AnimalCard from "./AnimalCard";
import AnimalPlayer from "./AnimalPlayer";
import type { AudioState } from "./types";
import { ChevronRightIcon } from "../icons";
import { useAlaiaPlayer } from "../useAlaiaPlayer";
import classes from "./animals.module.css";

export default function AnimalsPage() {
  const [audioState, setAudioState] = useState<AudioState>("idle");
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRequestRef = useRef(0);

  const startAudio = useCallback((index: number) => {
    const animal = alaiaAnimals[index];
    const audio = audioRef.current;
    if (!animal || !audio) return;

    const requestId = ++playRequestRef.current;
    const currentSource = audio.getAttribute("src");
    audio.pause();
    setAudioState("idle");

    if (currentSource !== animal.audio) {
      audio.src = animal.audio;
      audio.load();
    } else {
      try {
        audio.currentTime = 0;
      } catch {
        // Some browsers do not allow seeking before metadata is ready.
      }
    }

    const playPromise = audio.play();
    playPromise?.catch(() => {
      if (requestId === playRequestRef.current) {
        setAudioState("error");
      }
    });
  }, []);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seeking errors on unloaded media.
      }
    }

    setAudioState("idle");
  }, []);

  const {
    openIndex,
    currentItem: currentAnimal,
    openPlayer,
    closePlayer,
    move,
  } = useAlaiaPlayer(alaiaAnimals, {
    onOpen: startAudio,
    onChange: startAudio,
    onClose: stopAudio,
  });

  const replay = useCallback(() => {
    if (openIndex !== null) startAudio(openIndex);
  }, [openIndex, startAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="animals" />

      <Box inert={openIndex !== null} className={classes.content}>
        <Container size={1180} className={classes.inner}>
          <Box component="header" className={classes.topbar}>
            <BackButton href="/alaia" label="Volver a Mundo de Alaia">
              Mundo de Alaia
            </BackButton>
            <Badge color="sun" variant="light" size="md" className={classes.count}>
              {alaiaAnimals.length} amigos
            </Badge>
          </Box>

          <Box className={classes.hero}>
            <Text className="text-label" c="var(--color-coral-strong)">
              Mundo de Alaia
            </Text>
            <Title order={1} className={classes.title}>
              <Marker>Animales</Marker>
            </Title>
            <Text component="p" className={classes.intro}>
              Toca un animal para verlo y escucharlo.
            </Text>
          </Box>

          <SimpleGrid
            cols={{ base: 2, sm: 3, lg: 4 }}
            spacing={{ base: "md", lg: "lg" }}
            className={classes.grid}
          >
            {alaiaAnimals.map((animal, index) => (
              <AnimalCard
                key={animal.id}
                animal={animal}
                index={index}
                priority={index < 4}
                onSelect={(trigger) => openPlayer(index, trigger)}
              />
            ))}
          </SimpleGrid>

          <Box component="footer" className={classes.footer}>
            <Button
              component={Link}
              href="/alaia/animales/creditos"
              variant="default"
              rightSection={<ChevronRightIcon size={16} />}
              className={classes.creditsLink}
            >
              Créditos y fuentes
            </Button>
          </Box>
        </Container>
      </Box>

      <audio
        ref={audioRef}
        preload="auto"
        onPlay={() => setAudioState("playing")}
        onPause={() =>
          setAudioState((state) => (state === "playing" ? "idle" : state))
        }
        onEnded={() => setAudioState("idle")}
        onError={() => setAudioState("error")}
        className={classes.audio}
      />

      {currentAnimal && openIndex !== null ? (
        <AnimalPlayer
          animal={currentAnimal}
          index={openIndex}
          total={alaiaAnimals.length}
          audioState={audioState}
          onReplay={replay}
          onPrevious={() => move(-1)}
          onNext={() => move(1)}
          onClose={() => closePlayer()}
        />
      ) : null}
    </Box>
  );
}