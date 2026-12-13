"use client";

import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { alaiaBodyPartCount, alaiaBodyParts } from "@/lib/alaia-body";
import { BackButton } from "@/components/BackButton";
import { Marker } from "@/components/Marker";
import { PageDoodles } from "@/components/PageDoodles";
import BodyCard from "./BodyCard";
import BodyPlayer from "./BodyPlayer";
import FaceGameCard from "./FaceGameCard";
import { ChevronRightIcon } from "../icons";
import { useAlaiaPlayer } from "../useAlaiaPlayer";
import classes from "./body.module.css";

export default function BodyPage() {
  const { openIndex, currentItem, openPlayer, closePlayer, move } =
    useAlaiaPlayer(alaiaBodyParts);

  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="body" />

      <Box inert={openIndex !== null} className={classes.content}>
        <Container size={1180} className={classes.inner}>
          <Box component="header" className={classes.topbar}>
            <BackButton href="/alaia" label="Volver a Mundo de Alaia">
              Mundo de Alaia
            </BackButton>
            <Badge color="grass" variant="light" size="md" className={classes.count}>
              {alaiaBodyPartCount} partes
            </Badge>
          </Box>

          <Box className={classes.hero}>
            <Text className="text-label" c="var(--color-coral-strong)">
              Mundo de Alaia
            </Text>
            <Title order={1} className={classes.title}>
              Mi <Marker>cuerpo</Marker>
            </Title>
            <Text component="p" className={classes.intro}>
              Toca una parte para ver su dibujo y aprender su signo. También
              puedes jugar con MrPotato.
            </Text>
          </Box>

          <FaceGameCard />

          <SimpleGrid
            cols={{ base: 2, sm: 3, lg: 4 }}
            spacing={{ base: "md", lg: "lg" }}
            className={classes.grid}
          >
            {alaiaBodyParts.map((part, index) => (
              <BodyCard
                key={part.id}
                part={part}
                priority={index < 4}
                onSelect={(trigger) => openPlayer(index, trigger)}
              />
            ))}
          </SimpleGrid>

          <Box component="footer" className={classes.footer}>
            <Button
              component={Link}
              href="/alaia/cuerpo/creditos"
              variant="default"
              rightSection={<ChevronRightIcon size={16} />}
              className={classes.creditsLink}
            >
              Créditos y fuentes
            </Button>
          </Box>
        </Container>
      </Box>

      {currentItem && openIndex !== null ? (
        <BodyPlayer
          part={currentItem}
          index={openIndex}
          total={alaiaBodyPartCount}
          onPrevious={() => move(-1)}
          onNext={() => move(1)}
          onClose={() => closePlayer()}
        />
      ) : null}
    </Box>
  );
}