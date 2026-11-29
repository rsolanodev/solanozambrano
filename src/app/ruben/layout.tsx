import type { Metadata } from "next";
import { Box } from "@mantine/core";
import classes from "./layout.module.css";

export const metadata: Metadata = {
  title: "Espacio de Rubén · SolanoZambrano",
  description:
    "Planificación de comidas familiares, batch cooking y lista de la compra.",
};

export default function RubenLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Box data-app-shell="ruben" className={classes.root}>
      {children}
    </Box>
  );
}
