"use client";

import { useRef, useState } from "react";
import {
  ActionIcon,
  Box,
  Button,
  Image,
  Text,
  Title,
} from "@mantine/core";
import type { BodyPart } from "@/lib/alaia-body";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  HandIcon,
} from "../icons";
import { LoopDoodle, SunDoodle } from "@/components/CrayonDoodles";
import { useDialogFocus } from "../useDialogFocus";
import classes from "./BodyPlayer.module.css";

type BodyPlayerProps = {
  part: BodyPart;
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  onClose: () => void;
};

export default function BodyPlayer({
  part,
  index,
  total,
  onPrevious,
  onNext,
  onClose,
}: BodyPlayerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [signPartId, setSignPartId] = useState<string | null>(null);
  const showSign = signPartId === part.id;

  const { dialogRef } = useDialogFocus({
    onClose,
    onPrevious,
    onNext,
    initialFocusRef: closeButtonRef,
  });

  return (
    <Box
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="body-player-title"
      className={`alaia-player-enter ${classes.dialog}`}
    >
      <Box className={classes.doodleTop} aria-hidden="true">
        <SunDoodle />
      </Box>
      <Box className={classes.doodleBottom} aria-hidden="true">
        <LoopDoodle />
      </Box>

      <Box className={classes.inner}>
        <Box className={classes.header}>
          <ActionIcon
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            size={48}
            className={classes.close}
          >
            <CloseIcon size={22} />
          </ActionIcon>

          <Text component="p" aria-live="polite" className={classes.counter}>
            {index + 1} de {total}
          </Text>
        </Box>

        <Box className={classes.body}>
          <Box className={classes.media}>
            <Box className={classes.mediaInner}>
              <Image
                key={`${part.id}-${showSign ? "sign" : "drawing"}`}
                src={showSign ? part.sign.image : part.drawing}
                alt={showSign ? part.sign.alt : part.drawingAlt}
                width={720}
                height={720}
                fit="contain"
                className={showSign ? classes.signImage : classes.drawingImage}
              />
            </Box>
          </Box>

          <Box className={classes.details}>
            <Title id="body-player-title" order={2} className={classes.display}>
              {part.name}
            </Title>

            <Text component="p" className={classes.prompt}>
              {part.prompt}
            </Text>

            <Button
              type="button"
              onClick={() => setSignPartId(showSign ? null : part.id)}
              aria-pressed={showSign}
              aria-label={
                showSign
                  ? "Ver dibujo"
                  : "Ver signo en Lengua de Signos Española"
              }
              variant="light"
              color="sky"
              size="sm"
              leftSection={<HandIcon size={20} />}
              className={classes.signToggle}
            >
              {showSign ? "Ver dibujo" : "Ver signo LSE"}
            </Button>

            <Box className={classes.nav}>
              <ActionIcon
                type="button"
                onClick={onPrevious}
                aria-label="Parte anterior"
                size={56}
                className={classes.arrow}
              >
                <ChevronLeftIcon size={24} />
              </ActionIcon>

              <ActionIcon
                type="button"
                onClick={onNext}
                aria-label="Parte siguiente"
                size={56}
                className={classes.arrow}
              >
                <ChevronRightIcon size={24} />
              </ActionIcon>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}