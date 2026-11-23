"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import {
  Badge,
  Box,
  Card,
  Container,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { BackButton } from "@/components/BackButton";
import { Marker } from "@/components/Marker";
import { PageDoodles } from "@/components/PageDoodles";
import {
  SparkleDoodle,
  SunDoodle,
} from "@/components/CrayonDoodles";
import { alaiaApps, type AlaiaAppLogo } from "@/lib/alaia-apps";
import AnimalesLogo from "./AnimalesLogo";
import CuerpoLogo from "./CuerpoLogo";
import { ChevronRightIcon } from "./icons";
import classes from "./launcher.module.css";

const appLogos: Record<
  AlaiaAppLogo,
  ComponentType<{ className?: string; size?: number }>
> = {
  animales: AnimalesLogo,
  cuerpo: CuerpoLogo,
};

export default function AlaiaLauncherPage() {
  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="app" />

      <Container size={1120} className={classes.shell}>
        <Box component="header" className={classes.topbar}>
          <BackButton href="/" label="Volver a perfiles">
            Perfiles
          </BackButton>
          <Badge color="coral" variant="light" size="md" className={classes.context}>
            Alaia
          </Badge>
        </Box>

        <Stack align="center" gap="md" className={classes.hero}>
          <Text className="text-label" c="var(--color-coral-strong)">
            El mundo de Alaia
          </Text>
          <Title order={1} className={classes.title}>
            Mundo de <Marker>Alaia</Marker>
          </Title>
          <Text component="p" className={classes.lead}>
            Animales, cuerpo y signos para tocar, mirar y aprender.
          </Text>
        </Stack>

        <Box className={classes.appArea}>
          {alaiaApps.map((app) => {
            const Logo = appLogos[app.logo];

            return (
              <Card
                key={app.key}
                component={Link}
                href={app.href}
                aria-label={`Entrar en ${app.name}`}
                padding={0}
                radius="lg"
                className={classes.appCard}
              >
                <Box className={classes.logoStage}>
                  <SunDoodle className={classes.stageSun} />
                  <SparkleDoodle className={classes.stageSparkle} />
                  <Logo className={classes.logo} size={180} />
                </Box>

                <Box className={classes.appContent}>
                  <Text className="text-label" c="var(--color-coral-strong)">
                    App de Alaia
                  </Text>
                  <Title order={2} className={classes.appName}>
                    {app.name}
                  </Title>
                  <Text component="p" className={classes.description}>
                    {app.description}
                  </Text>

                  <Group gap="xs" className={classes.chips}>
                    {app.chips.map((chip) => (
                      <Badge
                        key={chip.label}
                        color={chip.color}
                        variant="light"
                      >
                        {chip.label}
                      </Badge>
                    ))}
                  </Group>

                  <Box component="span" className={classes.cta}>
                    Entrar a {app.name}
                    <ChevronRightIcon size={18} />
                  </Box>
                </Box>
              </Card>
            );
          })}
        </Box>

        <Text component="p" className={classes.footer}>
          Un espacio pequeño, tranquilo y lleno de descubrimientos.
        </Text>
      </Container>
    </Box>
  );
}