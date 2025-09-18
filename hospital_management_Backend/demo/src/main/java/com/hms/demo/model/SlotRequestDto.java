package com.hms.demo.model;

import lombok.Data;
import java.util.List;

@Data
public class SlotRequestDto {
    private Integer doctorId;
    private List<SingleSlotDto> slots;
}
