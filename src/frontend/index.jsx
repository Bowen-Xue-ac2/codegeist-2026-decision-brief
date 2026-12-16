import React, { useEffect, useState } from "react";
import ForgeReconciler, {
  Text,
  Heading,
  Strong,
  SectionMessage,
  Stack,
  Box,
  List,
  ListItem,
} from "@forge/ui";
import { invoke } from "@forge/bridge";

const Lines = ({ items }) =>
  Array.isArray(items) ? (
    <List type="unordered">
      {items.map((s, i) => (
        <ListItem key={i}>
          <Text>{s}</Text>
        </ListItem>
      ))}
    </List>
  ) : (
    <Text>{String(items)}</Text>
  );

const App = () => {
  const [brief, setBrief] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    invoke("getDecisionBrief")
      .then(setBrief)
      .catch((e) => setError(String(e && e.message ? e.message : e)));
  }, []);

  if (error) {
    return (
      <SectionMessage title="Could not load brief" appearance="error">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }
  if (!brief) return <Text>Loading decision brief…</Text>;

  return (
    <Stack space="space.200">
      <Heading size="medium">Decision Brief{brief.issueKey ? " · " + brief.issueKey : ""}</Heading>
      <Box>
        <Text><Strong>Decision to make:</Strong> {brief.decision} ({brief.status})</Text>
      </Box>
      <Box>
        <Text><Strong>Who is involved:</Strong> {brief.involved}</Text>
      </Box>
      <Box>
        <Text><Strong>Already decided:</Strong></Text>
        <Lines items={brief.alreadyDecided} />
      </Box>
      <Box>
        <Text><Strong>Still open or missing:</Strong></Text>
        <Lines items={brief.missingEvidence} />
      </Box>
      <SectionMessage title="Linked context" appearance="information">
        <Lines items={brief.linkedContext} />
      </SectionMessage>
      <Text>Based on the issue description and {brief.commentCount} comment(s). Check the sources before acting.</Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
