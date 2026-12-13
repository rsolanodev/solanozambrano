"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  Image,
  Text,
  Title,
} from "@mantine/core";
import { BackButton } from "@/components/BackButton";
import { PageDoodles } from "@/components/PageDoodles";
import { SparkleDoodle, SunDoodle } from "@/components/CrayonDoodles";
import {
  faceGameRounds,
  faceGameTotal,
  isDropOnFace,
  type FaceGameRound,
  type FaceGameRoundId,
} from "@/lib/alaia-face-game";
import { ChevronRightIcon, HandIcon } from "../icons";
import {
  MrPotatoFigure,
  MrPotatoGhost,
  MrPotatoPiece,
} from "./MrPotatoParts";
import classes from "./FaceGame.module.css";

type DragStart = {
  pointerId: number;
  startX: number;
  startY: number;
  rect: DOMRect;
};

type FocusRequest = "piece" | "complete" | null;

function signButtonLabel(round: FaceGameRound, open: boolean): string {
  if (!round.signPart) return "";
  const name = round.signPart.name.toLocaleLowerCase("es");
  return open
    ? `Ocultar signo de ${name} en Lengua de Signos Española`
    : `Ver signo de ${name} en Lengua de Signos Española`;
}

export default function FaceGame() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [placed, setPlaced] = useState<Set<FaceGameRoundId>>(() => new Set());
  const [selected, setSelected] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const [justPlaced, setJustPlaced] = useState<FaceGameRoundId | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const stageRef = useRef<HTMLDivElement>(null);
  const pieceButtonRef = useRef<HTMLButtonElement>(null);
  const completeButtonRef = useRef<HTMLButtonElement>(null);
  const focusAfterChangeRef = useRef<FocusRequest>(null);
  const dragStartRef = useRef<DragStart | null>(null);
  const suppressClickRef = useRef(false);
  const movedRef = useRef(false);

  const isComplete = roundIndex >= faceGameTotal;
  const currentRound = isComplete ? null : faceGameRounds[roundIndex];

  useEffect(() => {
    const request = focusAfterChangeRef.current;
    focusAfterChangeRef.current = null;

    if (request === "complete") {
      completeButtonRef.current?.focus();
    } else if (request === "piece") {
      pieceButtonRef.current?.focus();
    }
  }, [roundIndex]);

  function placeCurrent() {
    if (!currentRound) return;

    const nextRound = faceGameRounds[roundIndex + 1];
    setPlaced((previous) => {
      const next = new Set(previous);
      next.add(currentRound.id);
      return next;
    });
    setJustPlaced(currentRound.id);
    setSelected(false);
    setSignOpen(false);
    setDrag(null);
    setAnnouncement(
      nextRound
        ? `¡Muy bien! Ahora, ${nextRound.name.toLocaleLowerCase("es")}.`
        : "¡Muy bien! MrPotato está completo."
    );
    focusAfterChangeRef.current = nextRound ? "piece" : "complete";
    setRoundIndex((index) => index + 1);
  }

  function resetGame() {
    setPlaced(new Set());
    setRoundIndex(0);
    setSelected(false);
    setSignOpen(false);
    setDrag(null);
    setJustPlaced(null);
    setAnnouncement("Empezamos otra vez. Un ojo.");
    focusAfterChangeRef.current = "piece";
    dragStartRef.current = null;
    suppressClickRef.current = false;
    movedRef.current = false;
  }

  function selectPiece() {
    if (!currentRound) return;
    setSelected(true);
    setAnnouncement(
      `Has cogido ${currentRound.pieceName}. Toca su sitio en la cara.`
    );
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!currentRound) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rect: event.currentTarget.getBoundingClientRect(),
    };
    movedRef.current = false;
    suppressClickRef.current = false;
    setSelected(true);
    setDrag({ dx: 0, dy: 0 });
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.startX;
    const dy = event.clientY - start.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      movedRef.current = true;
    }
    setDrag({ dx, dy });
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    dragStartRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const dx = event.clientX - start.startX;
    const dy = event.clientY - start.startY;
    const pieceCenter = {
      x: start.rect.left + start.rect.width / 2 + dx,
      y: start.rect.top + start.rect.height / 2 + dy,
    };
    const stageRect = stageRef.current?.getBoundingClientRect();
    const accepted =
      stageRect && currentRound
        ? isDropOnFace(pieceCenter, stageRect, currentRound.dropZone)
        : false;

    suppressClickRef.current = movedRef.current;
    movedRef.current = false;
    setDrag(null);

    if (accepted) {
      placeCurrent();
    } else {
      setSelected(true);
    }
  }

  function handlePointerCancel() {
    dragStartRef.current = null;
    movedRef.current = false;
    setDrag(null);
  }

  function handlePieceClick() {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    selectPiece();
  }

  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="body" />

      <Container size={1040} className={classes.shell}>
        <Box component="header" className={classes.topbar}>
          <BackButton href="/alaia/cuerpo" label="Volver a Mi cuerpo">
            Mi cuerpo
          </BackButton>
          <Badge color="sun" variant="light" size="md" className={classes.counter}>
            {Math.min(roundIndex + 1, faceGameTotal)} de {faceGameTotal}
          </Badge>
        </Box>

        <Box className={classes.hero}>
          <Text
            className={`text-label ${classes.heroLabel}`}
            c="var(--color-coral-strong)"
          >
            Juega con
          </Text>
          <Title order={1} className={classes.title}>
            MrPotato
          </Title>
          <Text component="p" className={classes.lead}>
            Completa su cara, pieza a pieza.
          </Text>

          <Box className={classes.progress} aria-hidden="true">
            {faceGameRounds.map((round, index) => (
              <span
                key={round.id}
                className={[
                  classes.dot,
                  index < roundIndex ? classes.dotDone : "",
                  index === roundIndex ? classes.dotCurrent : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            ))}
          </Box>
        </Box>

        <Box className={classes.game}>
          <Box className={classes.promptArea}>
            {isComplete || !currentRound ? (
              <>
                <Text className="text-label" c="var(--color-ink-soft)">
                  Juego terminado
                </Text>
                <Title order={2} className={classes.completeTitle}>
                  ¡Muy bien, Alaia!
                </Title>
                <Text component="p" className={classes.completeText}>
                  MrPotato está completo. Ha quedado muy simpático.
                </Text>
              </>
            ) : (
              <>
                <Text className="text-label" c="var(--color-coral-strong)">
                  Pieza {roundIndex + 1}
                </Text>
                <Title order={2} className={classes.pieceTitle}>
                  {currentRound.name}
                </Title>
                <Text component="p" className={classes.promptText}>
                  {currentRound.prompt}
                </Text>
              </>
            )}
          </Box>

          <Box
            className={[
              classes.stageArea,
              signOpen ? classes.stageAreaSignOpen : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <Box className={classes.stageShell}>
              <span className={classes.stageSun} aria-hidden="true">
                <SunDoodle />
              </span>
              <span className={classes.stageSparkle} aria-hidden="true">
                <SparkleDoodle />
              </span>

              <Box
                ref={stageRef}
                className={classes.stage}
                data-testid="mrpotato-stage"
              >
                <MrPotatoFigure
                  placed={placed}
                  justPlaced={justPlaced}
                  className={classes.figure}
                />

                {currentRound ? (
                  <button
                    type="button"
                    onClick={placeCurrent}
                    className={[
                      classes.target,
                      selected ? classes.targetSelected : "",
                      drag ? classes.targetWhileDragging : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{
                      left: `${currentRound.spot.x}%`,
                      top: `${currentRound.spot.y}%`,
                      width: `${currentRound.spot.width}%`,
                      height: `${currentRound.spot.height}%`,
                    }}
                    aria-label={currentRound.targetLabel}
                  >
                    <MrPotatoGhost
                      id={currentRound.id}
                      className={classes.ghost}
                    />
                  </button>
                ) : null}

                {justPlaced ? (
                  <span
                    key={justPlaced}
                    className={classes.sparkleBurst}
                    aria-hidden="true"
                  >
                    <SparkleDoodle />
                  </span>
                ) : null}
              </Box>
            </Box>
          </Box>

          {isComplete || !currentRound ? (
            <Box className={classes.actionsArea}>
              <Box className={classes.completeActions}>
                <Button
                  ref={completeButtonRef}
                  type="button"
                  onClick={resetGame}
                  color="coral"
                  size="lg"
                  className={classes.completeButton}
                >
                  Jugar otra vez
                </Button>
                <Button
                  component={Link}
                  href="/alaia/cuerpo"
                  variant="default"
                  size="md"
                  className={classes.backButton}
                >
                  Ver todas las partes
                </Button>
              </Box>
            </Box>
          ) : (
            <Box className={classes.trayArea}>
              <Box className={classes.tray}>
                <button
                  ref={pieceButtonRef}
                  type="button"
                  onClick={handlePieceClick}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerCancel}
                  onDragStart={(event) => event.preventDefault()}
                  aria-label={currentRound.trayLabel}
                  aria-pressed={selected}
                  aria-describedby="mrpotato-hint"
                  className={[
                    classes.pieceButton,
                    selected ? classes.pieceSelected : "",
                    drag ? classes.pieceDragging : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={
                    drag
                      ? {
                          transform: `translate(${drag.dx}px, ${drag.dy}px)`,
                        }
                      : undefined
                  }
                >
                  <MrPotatoPiece
                    id={currentRound.id}
                    className={classes.piece}
                  />
                </button>

                <Box className={classes.trayCopy}>
                  <Text component="p" className={classes.pieceName}>
                    {currentRound.name}
                  </Text>
                  <Text
                    component="p"
                    id="mrpotato-hint"
                    className={classes.hint}
                  >
                    {selected
                      ? currentRound.selectedInstruction
                      : currentRound.instruction}
                  </Text>

                  {currentRound.signPart ? (
                    <Box className={classes.signBlock}>
                      <Button
                        type="button"
                        variant="light"
                        color="sky"
                        size="sm"
                        leftSection={<HandIcon size={20} />}
                        onClick={() => setSignOpen((open) => !open)}
                        aria-expanded={signOpen}
                        aria-controls="mrpotato-sign"
                        aria-label={signButtonLabel(
                          currentRound,
                          signOpen
                        )}
                        className={classes.signButton}
                      >
                        {signOpen ? "Ocultar signo" : "Ver signo LSE"}
                      </Button>

                      {signOpen ? (
                        <Box id="mrpotato-sign" className={classes.signCard}>
                          <Image
                            src={currentRound.signPart.sign.image}
                            alt={currentRound.signPart.sign.alt}
                            width={720}
                            height={720}
                            fit="contain"
                            className={classes.signImage}
                          />
                          <Text component="p" className={classes.signCaption}>
                            Signo de «
                            {currentRound.signPart.name.toLocaleLowerCase("es")}
                            »
                          </Text>
                        </Box>
                      ) : null}
                    </Box>
                  ) : currentRound.signNote ? (
                    <Text component="p" className={classes.signNote}>
                      {currentRound.signNote}
                    </Text>
                  ) : null}
                </Box>
              </Box>
            </Box>
          )}
        </Box>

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

        <Text
          component="p"
          className={classes.srOnly}
          aria-live="polite"
          aria-atomic="true"
        >
          {announcement}
        </Text>
      </Container>
    </Box>
  );
}