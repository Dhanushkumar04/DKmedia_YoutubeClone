import React from "react";
import { Link } from "react-router-dom";
import { Typography, Card, CardContent, CardMedia } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import {
  demoThumbnailUrl,
  demoVideoUrl,
  demoVideoTitle,
  demoChannelUrl,
  demoChannelTitle,
} from "../utils/constants";

const VideoCard = ({ video: { id: { videoId } = {}, snippet } }) => {
  return (
    <Card
      sx={{
        width: { xs: "100%", sm: "340px", md: "300px" },
        borderRadius: "10px",
        background: "#111",
        boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0 6px 16px rgba(0,0,0,0.45)",
        },
        mx: "auto",
      }}
    >
      <Link to={videoId ? `/video/${videoId}` : demoVideoUrl}>
        <CardMedia
          image={snippet?.thumbnails?.high?.url || demoThumbnailUrl}
          alt={snippet?.title}
          sx={{
            width: "100%",
            height: 180,
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
          }}
        />
      </Link>

      <CardContent
        sx={{
          backgroundColor: "#1A1A1A",
          height: "110px",
          padding: "10px 12px",
        }}
      >
        <Link to={videoId ? `/video/${videoId}` : demoVideoUrl}>
          <Typography variant="subtitle1" fontWeight="bold" color="#FFF">
            {snippet?.title?.length > 60
              ? snippet?.title.slice(0, 60) + "..."
              : snippet?.title || demoVideoTitle}
          </Typography>
        </Link>

        <Link
          to={
            snippet?.channelId
              ? `/channel/${snippet?.channelId}`
              : demoChannelUrl
          }
        >
          <Typography
            variant="subtitle2"
            color="#aaa"
            sx={{ display: "flex", alignItems: "center", mt: "6px" }}
          >
            {snippet?.channelTitle || demoChannelTitle}
            <CheckCircleIcon
              sx={{ fontSize: "14px", color: "gray", ml: "6px" }}
            />
          </Typography>
        </Link>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
