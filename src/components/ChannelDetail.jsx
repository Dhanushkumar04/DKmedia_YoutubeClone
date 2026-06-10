import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

import { Videos, ChannelCard } from "./";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const ChannelDetail = () => {
  const [channelDetail, setChannelDetail] = useState(null);
  const [videos, setVideos] = useState([]);

  const { id } = useParams();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        // Fetch channel info
        const channelData = await fetchFromAPI(`channels?part=snippet&id=${id}`);
        setChannelDetail(channelData?.items?.[0]);

        // Fetch videos of that channel
        const videosData = await fetchFromAPI(
          `search?channelId=${id}&part=snippet,id&order=date`
        );
        setVideos(videosData?.items || []);
      } catch (error) {
        console.error("Error fetching channel data:", error);
      }
    };

    fetchResults();
  }, [id]);

  // Show loader until channel details load
  if (!channelDetail?.snippet) {
    return (
      <Box
        minHeight="90vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  return (
    <Box minHeight="95vh">
      {/* Banner */}
      <Box>
        <div
          style={{
            height: "300px",
            background: "linear-gradient(90deg, #FF0000 0%, #CC0000 100%)",
            zIndex: 10,
          }}
        />
        <ChannelCard channelDetail={channelDetail} marginTop="-93px" />
      </Box>

      {/* Videos Section */}
      <Box p={2} display="flex">
        <Box sx={{ mr: { sm: "100px" } }} />
        <Videos videos={videos} />
      </Box>
    </Box>
  );
};

export default ChannelDetail;
