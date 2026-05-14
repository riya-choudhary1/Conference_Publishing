package com.ieee.model;

import java.util.List;

import com.ieee.service.ThreadExampleShe;

public class ThreadResponse {
    private List<ThreadExampleShe.ThreadData> threadDataList;
    private List<ThreadExampleShe.ThreadData> vmList;
    private List<ThreadExampleShe.ThreadData> containerList;

    public List<ThreadExampleShe.ThreadData> getThreadDataList() {
        return threadDataList;
    }

    public void setThreadDataList(List<ThreadExampleShe.ThreadData> threadDataList) {
        this.threadDataList = threadDataList;
    }

    public List<ThreadExampleShe.ThreadData> getVmList() {
        return vmList;
    }

    public void setVmList(List<ThreadExampleShe.ThreadData> vmList) {
        this.vmList = vmList;
    }

    public List<ThreadExampleShe.ThreadData> getContainerList() {
        return containerList;
    }

    public void setContainerList(List<ThreadExampleShe.ThreadData> containerList) {
        this.containerList = containerList;
    }

}
