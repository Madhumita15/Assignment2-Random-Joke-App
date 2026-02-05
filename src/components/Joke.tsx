import { Box, Button, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { Smile } from "lucide-react";
import type { JokeInterface } from "../typescript/interface/joke.interface";
import Loading from "./Loading";
import Error from "./Error"

const Joke = () => {
  const [jokeData, setJokeData] = useState<JokeInterface | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://official-joke-api.appspot.com/random_joke",
      );
    //   console.log(response?.data);
      setJokeData(response?.data);
    } catch (error) {
      setError((error as Error)?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=> {
    fetchData()
  }, [])
  

  const handleClick = () => {
    fetchData();
    setJokeData(null);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "100px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            width: "300px",
            boxShadow: "5px 5px 5px #eee6e6",
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              gap: "5px",
              color: "#313de2",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Smile /> Random Joke
          </Typography>

          {error && <Error />}
          {loading && <Loading />}

          {jokeData && (
            <Box>
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                {jokeData?.setup}
              </Typography>
              <Typography variant="body2" sx={{ marginTop: "10px" }}>
                {" "}
                <i> {jokeData?.punchline}</i>
              </Typography>
            </Box>
          )}
          <Button variant="contained" onClick={handleClick}>
            Get New Joke
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default Joke;
