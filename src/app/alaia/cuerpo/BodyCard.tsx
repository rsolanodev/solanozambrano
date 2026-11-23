import { Box, Card, Image, Text } from "@mantine/core";
import { bodyPartActionLabel, type BodyPart } from "@/lib/alaia-body";
import classes from "./BodyCard.module.css";

type BodyCardProps = {
  part: BodyPart;
  priority: boolean;
  onSelect: (trigger: HTMLButtonElement) => void;
};

export default function BodyCard({ part, priority, onSelect }: BodyCardProps) {
  return (
    <Card
      component="button"
      type="button"
      onClick={(event) => onSelect(event.currentTarget)}
      aria-label={bodyPartActionLabel(part)}
      padding={0}
      radius="lg"
      className={classes.card}
    >
      <Box className={classes.media}>
        <Image
          src={part.drawing}
          alt=""
          width={720}
          height={720}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fit="contain"
          className={classes.image}
        />
      </Box>

      <Box className={classes.info}>
        <Text component="span" className={classes.name}>
          {part.name}
        </Text>
      </Box>
    </Card>
  );
}