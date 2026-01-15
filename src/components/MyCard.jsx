import { Card, Image, Text, Badge, Button, Group, Affix, Title } from '@mantine/core';
import { useViewportSize } from '@mantine/hooks';

export const MyCard=({title, author,cover,description,rating,category})=> {
    
  return (
    <>
    
    <Card shadow="sm" padding="lg" radius="md" withBorder style={{width:"300px"}}>
      <Card.Section>
        <Image
          src={cover}
          w="100%"
          mah={220}
          fit='contain'
          alt={title}
          fallbackSrc="https://placehold.co/600x400?text=Placeholder"
          />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{title}</Text>
        <Badge color="pink">{rating}</Badge>
      </Group>

      <Text size="sm" c="dimmed">
        {description}
      </Text>
    
      <Text size="sm" c="blue">
        Szerző: {author}   
      </Text>
      
    </Card>
          </>
  );
}