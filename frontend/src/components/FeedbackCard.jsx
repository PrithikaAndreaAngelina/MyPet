import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FeedbackCard = ({ id, title, description, buttonText, link }) => {
  return (
    <Card key={id}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <a href={link}>{buttonText}</a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default FeedbackCard;
