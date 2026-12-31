import { Box, Title, List, Item, Text } from "./Difficulty.styled";

export default function Difficulty({ item }) {
  const levels = [
    { label: "Easy", value: 0 },
    { label: "Medium", value: 1 },
    { label: "Hard", value: 3 },
  ];

  return (
    <Box>
      <Title>Difficulty</Title>
      <List>
        {levels.map(({ label, value }) => (
          <Item key={value} $active={item.difficulty === value}>
            <Text $active={item.difficulty === value}>{label}</Text>
          </Item>
        ))}
      </List>
    </Box>
  );
}
