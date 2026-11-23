"use client";

import type { CSSProperties } from "react";
import {
  Anchor,
  Badge,
  Box,
  Card,
  Container,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { alaiaBodyParts } from "@/lib/alaia-body";
import { BackButton } from "@/components/BackButton";
import { Marker } from "@/components/Marker";
import { PageDoodles } from "@/components/PageDoodles";
import classes from "./credits.module.css";

const externalLinkProps = {
  target: "_blank",
  rel: "noreferrer",
} as const;

const tones = [
  "var(--color-coral)",
  "var(--color-sun)",
  "var(--color-grass)",
  "var(--color-sky)",
];

export default function BodyCreditsPage() {
  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="credits" />

      <Container size={1080} className={classes.shell}>
        <Box component="header" className={classes.topbar}>
          <BackButton href="/alaia/cuerpo" label="Volver a Mi cuerpo">
            Mi cuerpo
          </BackButton>
          <Badge color="sky" variant="light" size="md" className={classes.context}>
            Fuentes y licencias
          </Badge>
        </Box>

        <Box className={classes.hero}>
          <Text className="text-label" c="var(--color-coral-strong)">
            Mundo de Alaia
          </Text>
          <Title order={1} className={classes.title}>
            <Marker>Créditos</Marker>
          </Title>
          <Text component="p" className={classes.lead}>
            Los dibujos y las fotografías de los signos provienen del banco de
            imágenes y signos de la Fundación CNSE y conservan su licencia
            original.
          </Text>
        </Box>

        <SimpleGrid
          cols={{ base: 1, md: 2 }}
          spacing="lg"
          className={classes.grid}
        >
          {alaiaBodyParts.map((part, index) => (
            <Card
              key={part.id}
              padding="md"
              radius="lg"
              className={classes.card}
              style={
                {
                  "--card-tone": tones[index % tones.length],
                } as CSSProperties
              }
            >
              <Title order={2} size="h4" className={classes.partName}>
                {part.name}
              </Title>

              <Box component="dl" className={classes.definitions}>
                <Box className={classes.definitionGroup}>
                  <Badge
                    component="dt"
                    color="sky"
                    variant="light"
                    size="sm"
                    className={classes.term}
                  >
                    Dibujo y signo LSE
                  </Badge>
                  <Text
                    component="dd"
                    size="sm"
                    c="dimmed"
                    className={classes.definition}
                  >
                    <Anchor
                      href={part.sign.source.page}
                      {...externalLinkProps}
                      aria-label={`Dibujo y signo de ${part.name} en ${part.sign.source.provider} (abre en una pestaña nueva)`}
                      underline="always"
                    >
                      {part.sign.source.provider} ↗
                    </Anchor>
                    <span>
                      {" "}
                      · {part.sign.source.author} ·{" "}
                      {part.sign.source.license}
                    </span>
                  </Text>
                </Box>
              </Box>
            </Card>
          ))}
        </SimpleGrid>

        <Text component="p" className={classes.footer}>
          Gracias a la Fundación CNSE por compartir estos dibujos y signos.
        </Text>
      </Container>
    </Box>
  );
}