import Link from "next/link";
import { Box, Text, Title } from "@mantine/core";
import {
  SparkleDoodle,
  SunDoodle,
} from "@/components/CrayonDoodles";
import { faceGameRounds } from "@/lib/alaia-face-game";
import { ChevronRightIcon } from "../icons";
import { MrPotatoFigure } from "./MrPotatoParts";
import classes from "./FaceGameCard.module.css";

const allFaceParts = new Set(faceGameRounds.map((round) => round.id));

export default function FaceGameCard() {
  return (
    <Link
      href="/alaia/cuerpo/juego"
      aria-label="Jugar con MrPotato"
      className={classes.card}
    >
      <Box className={classes.previewStage} aria-hidden="true">
        <SunDoodle className={classes.sun} />
        <SparkleDoodle className={classes.sparkle} />
        <MrPotatoFigure
          placed={allFaceParts}
          className={classes.preview}
          decorative
        />
      </Box>

      <Box className={classes.content}>
        <Text className="text-label" c="var(--color-coral-strong)">
          Juego de Mi cuerpo
        </Text>
        <Title order={2} className={classes.title}>
          Juega con MrPotato
        </Title>
        <Text component="p" className={classes.text}>
          Ponle los dos ojos, las dos orejas, la nariz, la boca y un sombrero.
          Una pieza a la vez.
        </Text>
        <Box component="span" className={classes.cta}>
          Jugar
          <ChevronRightIcon size={18} />
        </Box>
      </Box>
    </Link>
  );
}