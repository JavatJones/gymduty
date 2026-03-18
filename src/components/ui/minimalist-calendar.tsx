import { userWorkoutsType } from "@/src/data/workouts";
import { useTheme } from "@/src/themes/theme-context";
import { MaterialIcons } from "@expo/vector-icons";
import {
    Calendar,
    CalendarTheme,
    toDateId,
} from "@marceloterreiro/flash-calendar";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

interface CalendarProps {
  workoutDatesUser: userWorkoutsType[];
}

export function BasicCalendar({ workoutDatesUser }: CalendarProps) {
  const { theme, currentTheme } = useTheme();

  const today = toDateId(new Date());
  const [selectedDate, setSelectedDate] = useState(today);

  const [datesCalendarFix, SetCaledarDatesFix] = useState<string[]>([]);

  //arreglar las fechas al formato del calendario
  useEffect(() => {
    if (!workoutDatesUser) return;
    const fixDates = workoutDatesUser.map((item) =>
      toDateId(item.workout_date),
    );
    SetCaledarDatesFix(fixDates);
  }, [currentTheme, workoutDatesUser]);

  //obtener el mes actual con slice para filtrar los dato y obtener el numero de entrenamientos actual
  const currentMonth = today.slice(0, 7);
  const workoutsThisMonth = datesCalendarFix.filter((date) =>
    date.startsWith(currentMonth),
  );

  const sexyTheme: CalendarTheme = {
    rowWeek: {
      container: { height: 10 },
    },
    rowMonth: {
      content: {
        fontSize: 20,
        color: theme.colors.subtext,
      },
    },
    itemDay: {
      base: () => ({
        container: {
          width: 12, // Bolitas más pequeñas para tamaño 50%
          height: 0,
          borderRadius: 999,
          alignSelf: "center",
          justifyContent: "center",
        },
        content: {
          display: "none", // Oculta el número por completo
        },
      }),

      idle: () => ({
        container: {
          backgroundColor: theme.colors.subtitle,
        },
      }),

      active: () => ({
        container: {
          backgroundColor: theme.colors.primary,
        },
      }),
    },
  };

  return (
    <View
      style={{
        flexDirection: "column",
      }}
    >
      <View
        style={{
          gap: 3,
          flex: 1,
        }}
      >
        <Text
          style={{
            color: theme.colors.title,
            fontWeight: "700",
            fontSize: 48,
          }}
        >
          {workoutsThisMonth.length}
        </Text>

        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 3,
          }}
        >
          <MaterialIcons
            name="calendar-month"
            size={32}
            color={theme.colors.subtext}
          ></MaterialIcons>
          <Text
            style={{
              color: theme.colors.subtext,
              fontWeight: "400",
              fontSize: 18,
              letterSpacing: 1.35,
            }}
          >
            Total de entrenamientos
          </Text>
        </View>
      </View>

      <View
        style={{
          width: "100%",
        }}
      >
        <Calendar
          calendarDayHeight={10}
          calendarRowHorizontalSpacing={8}
          calendarRowVerticalSpacing={4}
          theme={sexyTheme}
          calendarMonthHeaderHeight={20}
          calendarActiveDateRanges={datesCalendarFix.map((dateId) => ({
            startId: dateId,
            endId: dateId,
          }))}
          calendarFormatLocale="es-MX"
          onCalendarDayPress={setSelectedDate}
          calendarMonthId={selectedDate}
        />
      </View>
    </View>
  );
}
