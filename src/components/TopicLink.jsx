import { Fragment } from "react";
import { Link } from "react-router";
import { topicPathByName } from "../data/catalog";

export function TopicLink({ name }) {
  return <Link className="term" to={topicPathByName(name)}>{name}</Link>;
}

export function LinkedText({ parts }) {
  return parts.map((part, index) => (
    <Fragment key={index}>
      {typeof part === "string" ? part : <TopicLink name={part.topic} />}
    </Fragment>
  ));
}
