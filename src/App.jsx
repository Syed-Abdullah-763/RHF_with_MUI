import { yupResolver } from "@hookform/resolvers/yup";
import "./app.css";
import {
  Button,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const schema = yup.object({
  firstName: yup.string().min(3, "Too short").required(),
  lastName: yup.string().min(3, "Too short").required(),
  age: yup.number().positive().integer().required(),
  email: yup.string().email().required(),
  password: yup
    .string()
    .matches(/@/, "Must include @")
    .min(6, "Atleast 6 characters")
    .required(),
});

function App() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const submitHandler = (data) => {
    console.log("submit");
    console.log("data", data);
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  // console.log(watch("email"));

  return (
    <>
      {/* <form onSubmit={handleSubmit(submitHandler)}>
        <input
          type="text"
          placeholder="Enter your email"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && errors?.email?.message}
        <input
          type="text"
          placeholder="Enter your passwrod"
          {...register("password", {
            required: "password is required",
            minLength: {
              value: 6,
              message: "Atleast 6 characters are needed",
            },
          })}
        />
        {errors.password && errors?.password?.message}
        <button type="submit">Submit Form</button>
      </form> */}

      <main>
        <form onSubmit={handleSubmit(submitHandler)}>
          <Controller
            name="firstName"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth // ✅ one field per line
                label="First Name"
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                sx={{
                  mb: 2, // spacing between fields

                  // Label color
                  "& .MuiInputLabel-root": {
                    color: "#0f7ab8",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#0f7ab8",
                  },

                  // Border color
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0f7ab8",
                    },
                  },
                }}
              />
            )}
          />

          <Controller
            name="lastName"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth // ✅ one field per line
                label="Last Name"
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                sx={{
                  mb: 2, // spacing between fields

                  // Label color
                  "& .MuiInputLabel-root": {
                    color: "#0f7ab8",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#0f7ab8",
                  },

                  // Border color
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0f7ab8",
                    },
                  },
                }}
              />
            )}
          />

          <Controller
            name="age"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth // ✅ one field per line
                label="Age"
                type="number"
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                sx={{
                  mb: 2, // spacing between fields

                  // Label color
                  "& .MuiInputLabel-root": {
                    color: "#0f7ab8",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#0f7ab8",
                  },

                  // Border color
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0f7ab8",
                    },
                  },
                }}
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth // ✅ one field per line
                label="Email"
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                sx={{
                  mb: 2, // spacing between fields

                  // Label color
                  "& .MuiInputLabel-root": {
                    color: "#0f7ab8",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#0f7ab8",
                  },

                  // Border color
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0f7ab8",
                    },
                  },
                }}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <FormControl
                fullWidth
                variant="outlined"
                error={!!fieldState.error}
                sx={{
                  mb: 2,

                  // Label color
                  "& .MuiInputLabel-root": {
                    color: "#0f7ab8",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#0f7ab8",
                  },

                  // Border color
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0f7ab8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0f7ab8",
                    },
                  },
                }}
              >
                <InputLabel htmlFor="outlined-adornment-password">
                  Password
                </InputLabel>

                <OutlinedInput
                  {...field}
                  id="outlined-adornment-password"
                  type={showPassword ? "text" : "password"}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword
                            ? "hide the password"
                            : "show the password"
                        }
                        onClick={handleClickShowPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />

                <FormHelperText>{fieldState.error?.message}</FormHelperText>
              </FormControl>
            )}
          />

          <Button type="submit" variant="outlined">
            Outlined
          </Button>
        </form>
      </main>
    </>
  );
}

export default App;
